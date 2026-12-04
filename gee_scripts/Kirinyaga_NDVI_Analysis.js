
/***************************************************************
 KIRINYAGA COUNTY NDVI AND VEGETATION CHANGE ANALYSIS
 Google Earth Engine JavaScript

 Study area: Kirinyaga County, Kenya
 Analysis years: 1995, 2005, 2015 and 2025
 Baseline: 1995
 Image period: 1 January – 31 March
 Data: Landsat Collection 2, Tier 1, Level 2
 Output resolution: 30 metres
 Output CRS: EPSG:32637 (WGS 84 / UTM Zone 37N)

 NOTE:
 This is a reconstructed version of the final workflow.
 The 1995 baseline replaces 1996 because suitable 1996
 imagery was unavailable in the selected period.
****************************************************************/


// =============================================================
// 1. KIRINYAGA COUNTY BOUNDARY
// =============================================================

// Recovered boundary dataset and filtering approach.

var counties = ee.FeatureCollection('FAO/GAUL/2015/level2');

var kirinyaga = counties.filter(
  ee.Filter.eq('ADM2_NAME', 'Kirinyaga')
);

Map.centerObject(kirinyaga, 9);

Map.addLayer(
  kirinyaga,
  {color: 'red'},
  'Kirinyaga County Boundary'
);

print('Kirinyaga boundary:', kirinyaga);

print(
  'Number of matching features:',
  kirinyaga.size()
);


// =============================================================
// 2. DATE FILTERS
// =============================================================

// End date is 1 April because filterDate uses an exclusive
// end date. This includes January, February and March.

var start1995 = '1995-01-01';
var end1995   = '1995-04-01';

var start2005 = '2005-01-01';
var end2005   = '2005-04-01';

var start2015 = '2015-01-01';
var end2015   = '2015-04-01';

var start2025 = '2025-01-01';
var end2025   = '2025-04-01';


// =============================================================
// 3. CLOUD MASKING: LANDSAT 5 AND LANDSAT 7
// =============================================================

// QA_PIXEL bits:
// 0 = Fill
// 1 = Dilated cloud
// 3 = Cloud
// 4 = Cloud shadow
// 5 = Snow

function maskLandsat57(image) {

  var qa = image.select('QA_PIXEL');

  var mask = qa.bitwiseAnd(1 << 0).eq(0)
    .and(qa.bitwiseAnd(1 << 1).eq(0))
    .and(qa.bitwiseAnd(1 << 3).eq(0))
    .and(qa.bitwiseAnd(1 << 4).eq(0))
    .and(qa.bitwiseAnd(1 << 5).eq(0));

  return image.updateMask(mask);
}


// =============================================================
// 4. CLOUD MASKING: LANDSAT 8
// =============================================================

// QA_PIXEL bits:
// 0 = Fill
// 1 = Dilated cloud
// 2 = Cirrus
// 3 = Cloud
// 4 = Cloud shadow
// 5 = Snow

function maskLandsat8(image) {

  var qa = image.select('QA_PIXEL');

  var mask = qa.bitwiseAnd(1 << 0).eq(0)
    .and(qa.bitwiseAnd(1 << 1).eq(0))
    .and(qa.bitwiseAnd(1 << 2).eq(0))
    .and(qa.bitwiseAnd(1 << 3).eq(0))
    .and(qa.bitwiseAnd(1 << 4).eq(0))
    .and(qa.bitwiseAnd(1 << 5).eq(0));

  return image.updateMask(mask);
}


// =============================================================
// 5. SURFACE REFLECTANCE SCALING
// =============================================================

// Landsat Collection 2 Level 2 scaling:
// Reflectance = DN * 0.0000275 - 0.2

function scaleLandsat57(image) {

  var optical = image.select([
    'SR_B3',
    'SR_B4'
  ]).multiply(0.0000275).add(-0.2);

  return image.addBands(
    optical,
    null,
    true
  );
}


function scaleLandsat8(image) {

  var optical = image.select([
    'SR_B4',
    'SR_B5'
  ]).multiply(0.0000275).add(-0.2);

  return image.addBands(
    optical,
    null,
    true
  );
}


// =============================================================
// 6. NDVI CALCULATION FUNCTIONS
// =============================================================

// Landsat 5 and 7:
// Red = SR_B3
// NIR = SR_B4

function addNDVI57(image) {

  var ndvi = image.normalizedDifference([
    'SR_B4',
    'SR_B3'
  ]).rename('NDVI');

  return image.addBands(ndvi);
}


// Landsat 8:
// Red = SR_B4
// NIR = SR_B5

function addNDVI8(image) {

  var ndvi = image.normalizedDifference([
    'SR_B5',
    'SR_B4'
  ]).rename('NDVI');

  return image.addBands(ndvi);
}


// =============================================================
// 7. LANDSAT 5 COLLECTION: 1995
// =============================================================

var collection1995 = ee.ImageCollection(
  'LANDSAT/LT05/C02/T1_L2'
)
.filterBounds(kirinyaga)
.filterDate(start1995, end1995)
.map(maskLandsat57)
.map(scaleLandsat57)
.map(addNDVI57);

print(
  'Number of Landsat 5 images - 1995:',
  collection1995.size()
);


// =============================================================
// 8. LANDSAT 7 COLLECTION: 2005
// =============================================================

var collection2005 = ee.ImageCollection(
  'LANDSAT/LE07/C02/T1_L2'
)
.filterBounds(kirinyaga)
.filterDate(start2005, end2005)
.map(maskLandsat57)
.map(scaleLandsat57)
.map(addNDVI57);

print(
  'Number of Landsat 7 images - 2005:',
  collection2005.size()
);


// =============================================================
// 9. LANDSAT 8 COLLECTION: 2015
// =============================================================

var collection2015 = ee.ImageCollection(
  'LANDSAT/LC08/C02/T1_L2'
)
.filterBounds(kirinyaga)
.filterDate(start2015, end2015)
.map(maskLandsat8)
.map(scaleLandsat8)
.map(addNDVI8);

print(
  'Number of Landsat 8 images - 2015:',
  collection2015.size()
);


// =============================================================
// 10. LANDSAT 8 COLLECTION: 2025
// =============================================================

var collection2025 = ee.ImageCollection(
  'LANDSAT/LC08/C02/T1_L2'
)
.filterBounds(kirinyaga)
.filterDate(start2025, end2025)
.map(maskLandsat8)
.map(scaleLandsat8)
.map(addNDVI8);

print(
  'Number of Landsat 8 images - 2025:',
  collection2025.size()
);


// =============================================================
// 11. IMAGE COMPOSITING
// =============================================================

// Median composites reduce the influence of remaining
// clouds and other anomalous observations.

var ndvi1995 = collection1995
  .select('NDVI')
  .median()
  .clip(kirinyaga)
  .rename('NDVI_1995');


var ndvi2005 = collection2005
  .select('NDVI')
  .median()
  .clip(kirinyaga)
  .rename('NDVI_2005');


var ndvi2015 = collection2015
  .select('NDVI')
  .median()
  .clip(kirinyaga)
  .rename('NDVI_2015');


var ndvi2025 = collection2025
  .select('NDVI')
  .median()
  .clip(kirinyaga)
  .rename('NDVI_2025');


// =============================================================
// 12. NDVI VISUALIZATION
// =============================================================

var ndviVisualization = {
  min: -0.2,
  max: 0.8,
  palette: [
    'brown',
    'yellow',
    'green'
  ]
};

Map.addLayer(
  ndvi1995,
  ndviVisualization,
  'NDVI 1995',
  true
);

Map.addLayer(
  ndvi2005,
  ndviVisualization,
  'NDVI 2005',
  false
);

Map.addLayer(
  ndvi2015,
  ndviVisualization,
  'NDVI 2015',
  false
);

Map.addLayer(
  ndvi2025,
  ndviVisualization,
  'NDVI 2025',
  false
);


// =============================================================
// 13. MEAN NDVI STATISTICS
// =============================================================

var meanNDVI1995 = ndvi1995.reduceRegion({
  reducer: ee.Reducer.mean(),
  geometry: kirinyaga.geometry(),
  scale: 30,
  maxPixels: 1e13
});

var meanNDVI2005 = ndvi2005.reduceRegion({
  reducer: ee.Reducer.mean(),
  geometry: kirinyaga.geometry(),
  scale: 30,
  maxPixels: 1e13
});

var meanNDVI2015 = ndvi2015.reduceRegion({
  reducer: ee.Reducer.mean(),
  geometry: kirinyaga.geometry(),
  scale: 30,
  maxPixels: 1e13
});

var meanNDVI2025 = ndvi2025.reduceRegion({
  reducer: ee.Reducer.mean(),
  geometry: kirinyaga.geometry(),
  scale: 30,
  maxPixels: 1e13
});

print('Mean NDVI 1995:', meanNDVI1995);

print('Mean NDVI 2005:', meanNDVI2005);

print('Mean NDVI 2015:', meanNDVI2015);

print('Mean NDVI 2025:', meanNDVI2025);


// =============================================================
// 14. NDVI CHANGE DETECTION: 1995–2025
// =============================================================

// Subtract the baseline NDVI from the 2025 NDVI.

var ndviChange = ndvi2025
  .subtract(ndvi1995)
  .rename('NDVI_Change')
  .clip(kirinyaga);

print(
  'NDVI Change 1995–2025:',
  ndviChange
);


// =============================================================
// 15. NDVI CHANGE VISUALIZATION
// =============================================================

var changeVisualization = {
  min: -0.5,
  max: 0.5,
  palette: [
    'red',
    'yellow',
    'green'
  ]
};

Map.addLayer(
  ndviChange,
  changeVisualization,
  'NDVI Change 1995–2025',
  false
);


// =============================================================
// 16. VEGETATION CHANGE CLASSIFICATION
// =============================================================

// Thresholds:
// Below -0.05 = Class 1: Vegetation decline
// -0.05 to 0.05 = Class 2: Stable vegetation
// Above 0.05 = Class 3: Vegetation increase

var vegetationChangeClass = ndviChange.expression(
  "(change < -0.05) ? 1 : " +
  "((change > 0.05) ? 3 : 2)",
  {
    'change': ndviChange
  }
).rename('Vegetation_Change_Class');

print(
  'Vegetation change classes:',
  vegetationChangeClass
);


// =============================================================
// 17. CORRECTION: CLIP CLASSIFICATION TO KIRINYAGA
// =============================================================

// This is the correction added after discovering that
// pixels outside Kirinyaga were appearing as Class 2.
//
// It masks the classification outside the county boundary.

var vegetationChangeClassClipped =
  vegetationChangeClass.clip(kirinyaga);


// =============================================================
// 18. VEGETATION CHANGE CLASSIFICATION VISUALIZATION
// =============================================================

var vegetationClassVisualization = {
  min: 1,
  max: 3,
  palette: [
    'red',
    'yellow',
    'green'
  ]
};

Map.addLayer(
  vegetationChangeClassClipped,
  vegetationClassVisualization,
  'Vegetation Change Classification',
  false
);


// =============================================================
// 19. PIXEL AREA CALCULATION
// =============================================================

// Pixel area is converted from square metres to
// square kilometres.

var pixelArea = ee.Image.pixelArea().divide(1e6);


// =============================================================
// 20. AREA BY VEGETATION CHANGE CLASS
// =============================================================

// Band 0 = pixel area
// Band 1 = vegetation change class
//
// Group field 1 groups the area totals according to
// vegetation change class.
//
// The clipped classification is used to exclude
// locations outside Kirinyaga.

var areaByClass = pixelArea
  .addBands(vegetationChangeClassClipped)
  .reduceRegion({
    reducer: ee.Reducer.sum().group({
      groupField: 1,
      groupName: 'Class'
    }),
    geometry: kirinyaga.geometry(),
    scale: 30,
    maxPixels: 1e13
  });

print(
  'Vegetation change area (sq. km):',
  areaByClass
);


// =============================================================
// 21. EXPORT SETTINGS
// =============================================================

var exportFolder = 'Kirinyaga_NDVI_Exports';

var exportRegion = kirinyaga.geometry();

var exportScale = 30;

var exportCRS = 'EPSG:32637';

var exportMaxPixels = 1e13;


// =============================================================
// 22. EXPORT 1: NDVI 1995
// =============================================================

Export.image.toDrive({
  image: ndvi1995,
  description: 'NDVI_Kirinyaga_1995',
  folder: exportFolder,
  fileNamePrefix: 'NDVI_Kirinyaga_1995',
  region: exportRegion,
  scale: exportScale,
  crs: exportCRS,
  maxPixels: exportMaxPixels,
  fileFormat: 'GeoTIFF'
});


// =============================================================
// 23. EXPORT 2: NDVI 2005
// =============================================================

Export.image.toDrive({
  image: ndvi2005,
  description: 'NDVI_Kirinyaga_2005',
  folder: exportFolder,
  fileNamePrefix: 'NDVI_Kirinyaga_2005',
  region: exportRegion,
  scale: exportScale,
  crs: exportCRS,
  maxPixels: exportMaxPixels,
  fileFormat: 'GeoTIFF'
});


// =============================================================
// 24. EXPORT 3: NDVI 2015
// =============================================================

Export.image.toDrive({
  image: ndvi2015,
  description: 'NDVI_Kirinyaga_2015',
  folder: exportFolder,
  fileNamePrefix: 'NDVI_Kirinyaga_2015',
  region: exportRegion,
  scale: exportScale,
  crs: exportCRS,
  maxPixels: exportMaxPixels,
  fileFormat: 'GeoTIFF'
});


// =============================================================
// 25. EXPORT 4: NDVI 2025
// =============================================================

Export.image.toDrive({
  image: ndvi2025,
  description: 'NDVI_Kirinyaga_2025',
  folder: exportFolder,
  fileNamePrefix: 'NDVI_Kirinyaga_2025',
  region: exportRegion,
  scale: exportScale,
  crs: exportCRS,
  maxPixels: exportMaxPixels,
  fileFormat: 'GeoTIFF'
});


// =============================================================
// 26. EXPORT 5: NDVI CHANGE 1995–2025
// =============================================================

Export.image.toDrive({
  image: ndviChange,
  description: 'NDVI_Change_1995_2025',
  folder: exportFolder,
  fileNamePrefix: 'NDVI_Change_1995_2025',
  region: exportRegion,
  scale: exportScale,
  crs: exportCRS,
  maxPixels: exportMaxPixels,
  fileFormat: 'GeoTIFF'
});


// =============================================================
// 27. EXPORT 6: VEGETATION CHANGE CLASSIFICATION
// =============================================================

// IMPORTANT CORRECTION:
// Export vegetationChangeClassClipped rather than
// vegetationChangeClass so the classification is clipped
// to Kirinyaga County.

Export.image.toDrive({
  image: vegetationChangeClassClipped,
  description: 'Vegetation_Change_Classification',
  folder: exportFolder,
  fileNamePrefix: 'Vegetation_Change_Classification',
  region: exportRegion,
  scale: exportScale,
  crs: exportCRS,
  maxPixels: exportMaxPixels,
  fileFormat: 'GeoTIFF'
});


// =============================================================
// END OF KIRINYAGA NDVI AND VEGETATION CHANGE ANALYSIS
// =============================================================
