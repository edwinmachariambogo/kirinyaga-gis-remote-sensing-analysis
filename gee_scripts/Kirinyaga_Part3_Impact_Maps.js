
/***************************************************************
  GGI 3204 - PART 3
  INTEGRATED CLIMATE CHANGE IMPACT ANALYSIS
  STUDY AREA: KIRINYAGA COUNTY, KENYA

  OUTPUT MAPS:
  1. Water Resources Impact Map
  2. Agricultural Impact Map
  3. Biodiversity Impact Map

  PERIODS:
  Landsat vegetation indicators: 1995 and 2025
  Rainfall and temperature comparison: 2000 and 2020

  EXPORT:
  GeoTIFF
  WGS 1984 UTM Zone 37S - EPSG:32737
  1,000 metre output resolution

  EXPORT FOLDER:
  Kirinyaga_Part3_Impact_Maps
***************************************************************/


// =============================================================
// 1. GENERAL CONFIGURATION
// =============================================================

var STUDY_AREA_NAME = 'Kirinyaga County';

var EXPORT_FOLDER = 'Kirinyaga_Part3_Impact_Maps';

var TARGET_CRS = 'EPSG:32737';

var EXPORT_SCALE = 1000;

var MAX_PIXELS = 1e13;


// =============================================================
// 2. KIRINYAGA COUNTY BOUNDARY
//    Constructed directly from the GAUL dataset
// =============================================================

var gaul = ee.FeatureCollection(
  'FAO/GAUL/2015/level2'
);

var boundary = gaul
  .filter(ee.Filter.eq('ADM0_NAME', 'Kenya'))
  .filter(ee.Filter.eq('ADM2_NAME', 'Kirinyaga'));

var studyArea = boundary.geometry();

print('STUDY AREA:', boundary);
print('NUMBER OF BOUNDARY FEATURES:', boundary.size());

Map.centerObject(boundary, 10);

Map.addLayer(
  boundary.style({
    color: '000000',
    fillColor: '00000000',
    width: 2
  }),
  {},
  'Kirinyaga County Boundary'
);


// =============================================================
// 3. LANDSAT CLOUD MASKING AND VEGETATION INDICATORS
// =============================================================

function prepareLandsat5(image) {

  var qa = image.select('QA_PIXEL');

  var mask = qa.bitwiseAnd(1 << 0).eq(0)
    .and(qa.bitwiseAnd(1 << 1).eq(0))
    .and(qa.bitwiseAnd(1 << 3).eq(0))
    .and(qa.bitwiseAnd(1 << 4).eq(0))
    .and(qa.bitwiseAnd(1 << 5).eq(0))
    .and(image.select('QA_RADSAT').eq(0));

  var optical = image
    .select(['SR_B3', 'SR_B4', 'SR_B5'])
    .multiply(0.0000275)
    .add(-0.2);

  var red = optical.select('SR_B3');

  var nir = optical.select('SR_B4');

  var swir1 = optical.select('SR_B5');

  var ndvi = nir.subtract(red)
    .divide(nir.add(red))
    .rename('NDVI');

  var ndbi = swir1.subtract(nir)
    .divide(swir1.add(nir))
    .rename('NDBI');

  return ee.Image.cat([ndvi, ndbi])
    .updateMask(mask)
    .copyProperties(image, ['system:time_start']);
}


function prepareLandsat8(image) {

  var qa = image.select('QA_PIXEL');

  var mask = qa.bitwiseAnd(1 << 0).eq(0)
    .and(qa.bitwiseAnd(1 << 1).eq(0))
    .and(qa.bitwiseAnd(1 << 2).eq(0))
    .and(qa.bitwiseAnd(1 << 3).eq(0))
    .and(qa.bitwiseAnd(1 << 4).eq(0))
    .and(qa.bitwiseAnd(1 << 5).eq(0))
    .and(image.select('QA_RADSAT').eq(0));

  var optical = image
    .select(['SR_B4', 'SR_B5', 'SR_B6'])
    .multiply(0.0000275)
    .add(-0.2);

  var red = optical.select('SR_B4');

  var nir = optical.select('SR_B5');

  var swir1 = optical.select('SR_B6');

  var ndvi = nir.subtract(red)
    .divide(nir.add(red))
    .rename('NDVI');

  var ndbi = swir1.subtract(nir)
    .divide(swir1.add(nir))
    .rename('NDBI');

  return ee.Image.cat([ndvi, ndbi])
    .updateMask(mask)
    .copyProperties(image, ['system:time_start']);
}


// =============================================================
// 4. GENERATE LANDSAT INDICATORS FOR 1995 AND 2025
//    JANUARY - MARCH COMPOSITES
// =============================================================

function getLandsatMetrics(year) {

  var startDate = ee.Date.fromYMD(year, 1, 1);

  var endDate = ee.Date.fromYMD(year, 4, 1);

  var collection;

  if (year < 2013) {

    collection = ee.ImageCollection(
      'LANDSAT/LT05/C02/T1_L2'
    )
    .filterBounds(studyArea)
    .filterDate(startDate, endDate)
    .map(prepareLandsat5);

  } else if (year < 2025) {

    collection = ee.ImageCollection(
      'LANDSAT/LC08/C02/T1_L2'
    )
    .filterBounds(studyArea)
    .filterDate(startDate, endDate)
    .map(prepareLandsat8);

  } else {

    var landsat8 = ee.ImageCollection(
      'LANDSAT/LC08/C02/T1_L2'
    )
    .filterBounds(studyArea)
    .filterDate(startDate, endDate)
    .map(prepareLandsat8);

    var landsat9 = ee.ImageCollection(
      'LANDSAT/LC09/C02/T1_L2'
    )
    .filterBounds(studyArea)
    .filterDate(startDate, endDate)
    .map(prepareLandsat8);

    collection = landsat8.merge(landsat9);

  }

  print('LANDSAT IMAGE COUNT ' + year, collection.size());

  var composite = collection
    .median()
    .clip(studyArea);

  return composite;
}


var landsat1995 = getLandsatMetrics(1995);

var landsat2025 = getLandsatMetrics(2025);

var ndvi1995 = landsat1995.select('NDVI');

var ndvi2025 = landsat2025.select('NDVI');

var ndbi1995 = landsat1995.select('NDBI');

var ndbi2025 = landsat2025.select('NDBI');


// =============================================================
// 5. VEGETATION LOSS INDICATOR
// =============================================================

// Positive values indicate a decline in NDVI.
// Negative values indicate an increase in NDVI.

var vegetationLoss = ndvi1995
  .subtract(ndvi2025)
  .divide(0.4)
  .clamp(0, 1)
  .rename('Vegetation_Loss');


// =============================================================
// 6. BUILT-UP DISTURBANCE INDICATOR
// =============================================================

// NDBI change is used as a disturbance proxy.
// It is not a direct built-up land-cover classification.

var builtUpDisturbance = ndbi2025
  .subtract(ndbi1995)
  .divide(0.3)
  .clamp(0, 1)
  .rename('BuiltUp_Disturbance');


// =============================================================
// 7. RAINFALL ANALYSIS USING CHIRPS
//    JANUARY - MARCH TOTAL RAINFALL
// =============================================================

var chirps = ee.ImageCollection(
  'UCSB-CHG/CHIRPS/DAILY'
);


function getRainfall(year) {

  var start = ee.Date.fromYMD(year, 1, 1);

  var end = ee.Date.fromYMD(year, 4, 1);

  var rainfall = chirps
    .filterBounds(studyArea)
    .filterDate(start, end)
    .select('precipitation')
    .sum()
    .rename('Rainfall_' + year)
    .clip(studyArea);

  return rainfall;
}


var rainfall2000 = getRainfall(2000);

var rainfall2020 = getRainfall(2020);


// =============================================================
// 8. RAINFALL DECLINE INDICATOR
// =============================================================

// Higher values represent greater rainfall decline.
// If rainfall increased, rainfall stress is zero.

var rainfallStress = rainfall2000
  .subtract(rainfall2020)
  .divide(rainfall2000.max(1))
  .clamp(0, 1)
  .rename('Rainfall_Stress');


// =============================================================
// 9. LAND SURFACE TEMPERATURE USING MODIS
//    JANUARY - MARCH MEAN DAYTIME TEMPERATURE
// =============================================================

var modis = ee.ImageCollection(
  'MODIS/061/MOD11A2'
);


function getTemperature(year) {

  var start = ee.Date.fromYMD(year, 1, 1);

  var end = ee.Date.fromYMD(year, 4, 1);

  var temperature = modis
    .filterBounds(studyArea)
    .filterDate(start, end)
    .select('LST_Day_1km')
    .mean()
    .multiply(0.02)
    .subtract(273.15)
    .rename('Temperature_' + year)
    .clip(studyArea);

  return temperature;
}


var temperature2000 = getTemperature(2000);

var temperature2020 = getTemperature(2020);


// =============================================================
// 10. TEMPERATURE INCREASE INDICATOR
// =============================================================

// A 5 degree Celsius increase is used as the
// upper normalization limit for this index.

var temperatureStress = temperature2020
  .subtract(temperature2000)
  .divide(5)
  .clamp(0, 1)
  .rename('Temperature_Stress');


// =============================================================
// 11. TERRAIN SLOPE INDICATOR
// =============================================================

var dem = ee.Image('USGS/SRTMGL1_003')
  .clip(studyArea);

var slope = ee.Terrain.slope(dem)
  .rename('Slope');

var slopeStress = slope
  .divide(45)
  .clamp(0, 1)
  .rename('Slope_Stress');


// =============================================================
// 12. AGRICULTURAL LAND MASK
//    ESA WORLD COVER 2021
// =============================================================

var worldCover = ee.ImageCollection(
  'ESA/WorldCover/v200'
)
.first()
.select('Map')
.clip(studyArea);

// ESA WorldCover class 40 = Cropland.

var croplandMask = worldCover.eq(40);

print('ESA WORLD COVER:', worldCover);


// =============================================================
// 13. WATER RESOURCES IMPACT INDEX
// =============================================================

// Indicators and weights:
// Rainfall stress       = 35%
// Temperature stress    = 25%
// Vegetation loss       = 25%
// Terrain slope         = 15%

var waterImpact = rainfallStress
  .multiply(0.35)
  .add(temperatureStress.multiply(0.25))
  .add(vegetationLoss.multiply(0.25))
  .add(slopeStress.multiply(0.15))
  .clamp(0, 1)
  .rename('Water_Impact_Index')
  .clip(studyArea);


// =============================================================
// 14. AGRICULTURAL IMPACT INDEX
// =============================================================

// Indicators and weights:
// Rainfall stress       = 30%
// Temperature stress    = 25%
// Vegetation loss       = 30%
// Terrain slope         = 15%

var agricultureImpact = rainfallStress
  .multiply(0.30)
  .add(temperatureStress.multiply(0.25))
  .add(vegetationLoss.multiply(0.30))
  .add(slopeStress.multiply(0.15))
  .clamp(0, 1)
  .rename('Agricultural_Impact_Index')
  .updateMask(croplandMask)
  .clip(studyArea);


// =============================================================
// 15. BIODIVERSITY IMPACT INDEX
// =============================================================

// Indicators and weights:
// Vegetation loss       = 40%
// Built-up disturbance  = 25%
// Temperature stress    = 20%
// Rainfall stress       = 15%

var biodiversityImpact = vegetationLoss
  .multiply(0.40)
  .add(builtUpDisturbance.multiply(0.25))
  .add(temperatureStress.multiply(0.20))
  .add(rainfallStress.multiply(0.15))
  .clamp(0, 1)
  .rename('Biodiversity_Impact_Index')
  .clip(studyArea);


// =============================================================
// 16. CLASSIFICATION FUNCTION
// =============================================================

// Classes:
// 1 = Low impact
// 2 = Moderate impact
// 3 = High impact
// 4 = Very high impact

function classifyImpact(image, bandName) {

  var classes = image.expression(
    "b(0) < 0.25 ? 1" +
    " : b(0) < 0.50 ? 2" +
    " : b(0) < 0.75 ? 3" +
    " : 4"
  )
  .rename(bandName)
  .toByte()
  .clip(studyArea);

  return classes;
}


// =============================================================
// 17. GENERATE THE THREE CLASSIFIED IMPACT MAPS
// =============================================================

var waterImpactClass = classifyImpact(
  waterImpact,
  'Water_Impact_Class'
);

var agricultureImpactClass = classifyImpact(
  agricultureImpact,
  'Agricultural_Impact_Class'
);

var biodiversityImpactClass = classifyImpact(
  biodiversityImpact,
  'Biodiversity_Impact_Class'
);


// =============================================================
// 18. MAP VISUALIZATION
// =============================================================

// Classification colours:
// Low       = Green
// Moderate  = Yellow
// High      = Orange
// Very High = Red

var impactPalette = [
  '1A9850',
  'FEE08B',
  'F46D43',
  'A50026'
];


// WATER RESOURCES MAP

Map.addLayer(
  waterImpactClass,
  {
    min: 1,
    max: 4,
    palette: impactPalette
  },
  'WATER RESOURCES IMPACT CLASSIFICATION',
  true
);


// AGRICULTURAL MAP

Map.addLayer(
  agricultureImpactClass,
  {
    min: 1,
    max: 4,
    palette: impactPalette
  },
  'AGRICULTURAL IMPACT CLASSIFICATION',
  false
);


// BIODIVERSITY MAP

Map.addLayer(
  biodiversityImpactClass,
  {
    min: 1,
    max: 4,
    palette: impactPalette
  },
  'BIODIVERSITY IMPACT CLASSIFICATION',
  false
);


// =============================================================
// 19. CONTINUOUS IMPACT INDEX VISUALIZATION
// =============================================================

var indexVisualization = {
  min: 0,
  max: 1,
  palette: [
    '1A9850',
    '91CF60',
    'FEE08B',
    'FC8D59',
    'D73027'
  ]
};

Map.addLayer(
  waterImpact,
  indexVisualization,
  'Water Impact Continuous Index',
  false
);

Map.addLayer(
  agricultureImpact,
  indexVisualization,
  'Agricultural Impact Continuous Index',
  false
);

Map.addLayer(
  biodiversityImpact,
  indexVisualization,
  'Biodiversity Impact Continuous Index',
  false
);


// =============================================================
// 20. DISPLAY SUPPORTING ENVIRONMENTAL INDICATORS
// =============================================================

Map.addLayer(
  vegetationLoss,
  {
    min: 0,
    max: 1,
    palette: ['FFFFFF', 'FFFF00', 'FF0000']
  },
  'Vegetation Loss Indicator',
  false
);

Map.addLayer(
  rainfallStress,
  {
    min: 0,
    max: 1,
    palette: ['FFFFFF', '87CEEB', '00008B']
  },
  'Rainfall Stress Indicator',
  false
);

Map.addLayer(
  temperatureStress,
  {
    min: 0,
    max: 1,
    palette: ['FFFFFF', 'FFA500', '8B0000']
  },
  'Temperature Stress Indicator',
  false
);

Map.addLayer(
  builtUpDisturbance,
  {
    min: 0,
    max: 1,
    palette: ['FFFFFF', 'FFA500', '8B0000']
  },
  'Built-up Disturbance Indicator',
  false
);


// =============================================================
// 21. PRINT ANALYSIS INFORMATION
// =============================================================

print('========================================');

print('KIRINYAGA PART 3 IMPACT ANALYSIS');

print('========================================');

print('Study area:', STUDY_AREA_NAME);

print('Vegetation comparison:', '1995 - 2025');

print('Rainfall comparison:', '2000 - 2020');

print('Temperature comparison:', '2000 - 2020');

print('Output CRS:', TARGET_CRS);

print('Output resolution:', EXPORT_SCALE, 'metres');

print('Water impact index:', waterImpact);

print('Agricultural impact index:', agricultureImpact);

print('Biodiversity impact index:', biodiversityImpact);

print('Water classification:', waterImpactClass);

print('Agricultural classification:', agricultureImpactClass);

print('Biodiversity classification:', biodiversityImpactClass);


// =============================================================
// 22. EXPORT FUNCTION
// =============================================================

function exportRaster(image, description, fileName) {

  Export.image.toDrive({

    image: image,

    description: description,

    folder: EXPORT_FOLDER,

    fileNamePrefix: fileName,

    region: studyArea,

    crs: TARGET_CRS,

    scale: EXPORT_SCALE,

    maxPixels: MAX_PIXELS,

    fileFormat: 'GeoTIFF'

  });

}


// =============================================================
// 23. EXPORT WATER RESOURCES IMPACT MAP
// =============================================================

exportRaster(
  waterImpactClass,
  'Kirinyaga_Water_Resources_Impact_Classification',
  'Kirinyaga_Water_Resources_Impact_Classification'
);

exportRaster(
  waterImpact,
  'Kirinyaga_Water_Resources_Impact_Index',
  'Kirinyaga_Water_Resources_Impact_Index'
);


// =============================================================
// 24. EXPORT AGRICULTURAL IMPACT MAP
// =============================================================

exportRaster(
  agricultureImpactClass,
  'Kirinyaga_Agricultural_Impact_Classification',
  'Kirinyaga_Agricultural_Impact_Classification'
);

exportRaster(
  agricultureImpact,
  'Kirinyaga_Agricultural_Impact_Index',
  'Kirinyaga_Agricultural_Impact_Index'
);


// =============================================================
// 25. EXPORT BIODIVERSITY IMPACT MAP
// =============================================================

exportRaster(
  biodiversityImpactClass,
  'Kirinyaga_Biodiversity_Impact_Classification',
  'Kirinyaga_Biodiversity_Impact_Classification'
);

exportRaster(
  biodiversityImpact,
  'Kirinyaga_Biodiversity_Impact_Index',
  'Kirinyaga_Biodiversity_Impact_Index'
);


// =============================================================
// 26. COMPLETION MESSAGE
// =============================================================

print('========================================');

print('ALL SIX EXPORT TASKS HAVE BEEN CREATED.');

print('OPEN THE TASKS TAB TO START EXPORTING.');

print('GOOGLE DRIVE FOLDER:', EXPORT_FOLDER);

print('OUTPUT FORMAT: GEOTIFF');

print('OUTPUT CRS:', TARGET_CRS);

print('OUTPUT RESOLUTION:', EXPORT_SCALE, 'METRES');

print('========================================');
