
// ================================================================
// KIRINYAGA COUNTY: LAND USE / LAND COVER (LULC) CLASSIFICATION
// Study years: 1995, 2005, 2015, 2025
// Data: Landsat Collection 2, Level 2 Surface Reflectance
// Classifier: Random Forest
// Spatial resolution: 30 metres
//
// IMPORTANT:
// Training labels are generated from spectral-index rules.
// These are preliminary pseudo-labels, NOT independent ground truth.
// Do not report their training accuracy as independent validation.
// ================================================================


// ------------------------------------------------
// 1. STUDY AREA: KIRINYAGA COUNTY
// ------------------------------------------------

var boundary = ee.FeatureCollection('FAO/GAUL/2015/level2')
  .filter(ee.Filter.eq('ADM0_NAME', 'Kenya'))
  .filter(ee.Filter.eq('ADM2_NAME', 'Kirinyaga'));

var roi = boundary.geometry();

Map.centerObject(roi, 10);

Map.addLayer(
  boundary,
  {color: 'black'},
  'Kirinyaga County Boundary',
  true
);

print('Study area:', boundary);
print('Boundary feature count:', boundary.size());


// ------------------------------------------------
// 2. LULC CLASS DEFINITIONS
// ------------------------------------------------

// Class codes:
// 0 = Water
// 1 = Built-up
// 2 = Cropland
// 3 = Grassland / Shrubland
// 4 = Forest

var classNames = ee.Dictionary({
  '0': 'Water',
  '1': 'Built-up',
  '2': 'Cropland',
  '3': 'Grassland / Shrubland',
  '4': 'Forest'
});

var classPalette = [
  '2878B5',  // Water - blue
  'D7191C',  // Built-up - red
  'F2C14E',  // Cropland - yellow
  'A6D96A',  // Grassland / Shrubland - light green
  '1A9641'   // Forest - dark green
];

var predictorBands = [
  'blue',
  'green',
  'red',
  'nir',
  'swir1',
  'swir2',
  'NDVI',
  'MNDWI',
  'NDBI'
];


// ------------------------------------------------
// 3. CLOUD MASK AND LANDSAT 5 / LANDSAT 7 PREPARATION
// ------------------------------------------------

function prepareL57(image) {

  var qa = image.select('QA_PIXEL');

  // Remove fill, dilated cloud, cloud, cloud shadow and snow.
  var clearMask = qa.bitwiseAnd(63).eq(0);

  // Remove saturated pixels.
  var saturationMask = image.select('QA_RADSAT').eq(0);

  // Collection 2 Level 2 surface-reflectance scaling.
  var optical = image.select([
    'SR_B1',
    'SR_B2',
    'SR_B3',
    'SR_B4',
    'SR_B5',
    'SR_B7'
  ]).multiply(0.0000275).add(-0.2);

  optical = optical.rename([
    'blue',
    'green',
    'red',
    'nir',
    'swir1',
    'swir2'
  ]);

  var result = optical
    .updateMask(clearMask)
    .updateMask(saturationMask);

  return result.copyProperties(image, ['system:time_start']);
}


// ------------------------------------------------
// 4. CLOUD MASK AND LANDSAT 8 / LANDSAT 9 PREPARATION
// ------------------------------------------------

function prepareL89(image) {

  var qa = image.select('QA_PIXEL');

  // Remove fill, dilated cloud, cirrus, cloud,
  // cloud shadow and snow.
  var clearMask = qa.bitwiseAnd(63).eq(0);

  var saturationMask = image.select('QA_RADSAT').eq(0);

  var optical = image.select([
    'SR_B2',
    'SR_B3',
    'SR_B4',
    'SR_B5',
    'SR_B6',
    'SR_B7'
  ]).multiply(0.0000275).add(-0.2);

  optical = optical.rename([
    'blue',
    'green',
    'red',
    'nir',
    'swir1',
    'swir2'
  ]);

  var result = optical
    .updateMask(clearMask)
    .updateMask(saturationMask);

  return result.copyProperties(image, ['system:time_start']);
}


// ------------------------------------------------
// 5. ADD SPECTRAL INDICES
// ------------------------------------------------

function addIndices(image) {

  var ndvi = image.normalizedDifference([
    'nir',
    'red'
  ]).rename('NDVI');

  var mndwi = image.normalizedDifference([
    'green',
    'swir1'
  ]).rename('MNDWI');

  var ndbi = image.normalizedDifference([
    'swir1',
    'nir'
  ]).rename('NDBI');

  return image.addBands([
    ndvi,
    mndwi,
    ndbi
  ]);
}


// ------------------------------------------------
// 6. CREATE LANDSAT COMPOSITES FOR EACH YEAR
// ------------------------------------------------

// Use January 1 to April 1 for each year.
// The end date is exclusive, so this includes January,
// February and March.

var startMonth = '-01-01';
var endMonth = '-04-01';


// 1995: Landsat 5 TM

var landsat1995 = ee.ImageCollection(
  'LANDSAT/LT05/C02/T1_L2'
)
.filterBounds(roi)
.filterDate('1995-01-01', '1995-04-01')
.map(prepareL57);

print('1995 Landsat 5 image count:', landsat1995.size());

var composite1995 = addIndices(
  landsat1995.median().clip(roi)
);


// 2005: Landsat 7 ETM+

var landsat2005 = ee.ImageCollection(
  'LANDSAT/LE07/C02/T1_L2'
)
.filterBounds(roi)
.filterDate('2005-01-01', '2005-04-01')
.map(prepareL57);

print('2005 Landsat 7 image count:', landsat2005.size());

var composite2005 = addIndices(
  landsat2005.median().clip(roi)
);


// 2015: Landsat 8 OLI

var landsat2015 = ee.ImageCollection(
  'LANDSAT/LC08/C02/T1_L2'
)
.filterBounds(roi)
.filterDate('2015-01-01', '2015-04-01')
.map(prepareL89);

print('2015 Landsat 8 image count:', landsat2015.size());

var composite2015 = addIndices(
  landsat2015.median().clip(roi)
);


// 2025: Landsat 8 and Landsat 9

var landsat8_2025 = ee.ImageCollection(
  'LANDSAT/LC08/C02/T1_L2'
)
.filterBounds(roi)
.filterDate('2025-01-01', '2025-04-01')
.map(prepareL89);

var landsat9_2025 = ee.ImageCollection(
  'LANDSAT/LC09/C02/T1_L2'
)
.filterBounds(roi)
.filterDate('2025-01-01', '2025-04-01')
.map(prepareL89);

var landsat2025 = landsat8_2025.merge(landsat9_2025);

print('2025 Landsat 8 image count:', landsat8_2025.size());
print('2025 Landsat 9 image count:', landsat9_2025.size());
print('2025 combined image count:', landsat2025.size());

var composite2025 = addIndices(
  landsat2025.median().clip(roi)
);


// ------------------------------------------------
// 7. DISPLAY COMPOSITES
// ------------------------------------------------

var rgbVis = {
  bands: ['red', 'green', 'blue'],
  min: 0.02,
  max: 0.30,
  gamma: 1.2
};

Map.addLayer(composite1995, rgbVis, '1995 Landsat Composite', false);
Map.addLayer(composite2005, rgbVis, '2005 Landsat Composite', false);
Map.addLayer(composite2015, rgbVis, '2015 Landsat Composite', false);
Map.addLayer(composite2025, rgbVis, '2025 Landsat Composite', false);


// ------------------------------------------------
// 8. GENERATE PRELIMINARY SPECTRAL TRAINING LABELS
// ------------------------------------------------

// These rules generate provisional labels from spectral
// behaviour. They are not field observations or verified
// reference samples.

function generateLabels(composite) {

  var ndvi = composite.select('NDVI');
  var mndwi = composite.select('MNDWI');
  var ndbi = composite.select('NDBI');

  // Default class: Grassland / Shrubland.
  var labels = ee.Image.constant(3)
    .rename('label')
    .toByte()
    .setDefaultProjection(composite.select('blue').projection())
    .clip(roi);

  // Forest.
  labels = labels.where(
    ndvi.gt(0.65),
    4
  );

  // Cropland.
  labels = labels.where(
    ndvi.gt(0.35).and(ndvi.lte(0.65)),
    2
  );

  // Built-up.
  labels = labels.where(
    ndbi.gt(0.05).and(ndvi.lt(0.35)),
    1
  );

  // Water: applied last to take priority.
  labels = labels.where(
    mndwi.gt(0.10).and(ndvi.lt(0.20)),
    0
  );

  return labels.rename('label');
}


// ------------------------------------------------
// 9. RANDOM FOREST CLASSIFICATION FUNCTION
// ------------------------------------------------

function classifyYear(composite, year) {

  var labels = generateLabels(composite);

  var trainingImage = composite
    .select(predictorBands)
    .addBands(labels);

  // Generate up to 400 samples for each class.
  var samples = trainingImage.stratifiedSample({
    numPoints: 400,
    classBand: 'label',
    region: roi,
    scale: 30,
    classValues: [0, 1, 2, 3, 4],
    classPoints: [400, 400, 400, 400, 400],
    seed: 42,
    geometries: false,
    tileScale: 4
  });

  print(year + ' training sample count:', samples.size());

  print(
    year + ' training sample distribution:',
    samples.aggregate_histogram('label')
  );

  // Random Forest classifier.
  var classifier = ee.Classifier.smileRandomForest({
    numberOfTrees: 100,
    variablesPerSplit: null,
    minLeafPopulation: 1,
    bagFraction: 0.7,
    seed: 42
  }).train({
    features: samples,
    classProperty: 'label',
    inputProperties: predictorBands
  });

  var classified = composite
    .select(predictorBands)
    .classify(classifier)
    .rename('LULC')
    .toByte()
    .clip(roi);

  return classified.set('year', year);
}


// ------------------------------------------------
// 10. CLASSIFY ALL FOUR YEARS
// ------------------------------------------------

var lulc1995 = classifyYear(composite1995, 1995);
var lulc2005 = classifyYear(composite2005, 2005);
var lulc2015 = classifyYear(composite2015, 2015);
var lulc2025 = classifyYear(composite2025, 2025);


// ------------------------------------------------
// 11. DISPLAY CLASSIFIED MAPS
// ------------------------------------------------

var lulcVis = {
  min: 0,
  max: 4,
  palette: classPalette
};

Map.addLayer(lulc1995, lulcVis, 'LULC 1995', false);
Map.addLayer(lulc2005, lulcVis, 'LULC 2005', false);
Map.addLayer(lulc2015, lulcVis, 'LULC 2015', false);
Map.addLayer(lulc2025, lulcVis, 'LULC 2025', true);


// ------------------------------------------------
// 12. LAND-COVER AREA STATISTICS
// ------------------------------------------------

function calculateArea(classified, year) {

  var areaImage = ee.Image.pixelArea()
    .divide(1000000)
    .rename('area_km2')
    .addBands(classified.rename('class'));

  var grouped = areaImage.reduceRegion({
    reducer: ee.Reducer.sum().group({
      groupField: 1,
      groupName: 'class'
    }),
    geometry: roi,
    scale: 30,
    maxPixels: 1e13,
    tileScale: 4
  });

  var groups = ee.List(grouped.get('groups'));

  var features = ee.FeatureCollection(
    groups.map(function(item) {

      item = ee.Dictionary(item);

      var classID = ee.Number(item.get('class')).int();

      return ee.Feature(null, {
        'year': year,
        'class_id': classID,
        'class_name': classNames.get(classID.format()),
        'area_km2': item.get('sum')
      });

    })
  );

  var totalArea = ee.Number(
    features.aggregate_sum('area_km2')
  );

  features = features.map(function(feature) {

    var area = ee.Number(feature.get('area_km2'));

    return feature.set(
      'percentage',
      area.divide(totalArea).multiply(100)
    );

  });

  print(year + ' LULC area statistics:', features);

  print(year + ' total classified area (km2):', totalArea);

  return features;
}


// Calculate statistics for each year.

var stats1995 = calculateArea(lulc1995, 1995);
var stats2005 = calculateArea(lulc2005, 2005);
var stats2015 = calculateArea(lulc2015, 2015);
var stats2025 = calculateArea(lulc2025, 2025);


// Combine all statistics.

var allStatistics = stats1995
  .merge(stats2005)
  .merge(stats2015)
  .merge(stats2025);

print('Combined LULC statistics:', allStatistics);


// ------------------------------------------------
// 13. LAND-COVER CHANGE DETECTION
// ------------------------------------------------

// Transition code = (old class * 10) + new class.
//
// Example:
// 24 means Cropland (2) changed to Forest (4).
// 41 means Forest (4) changed to Built-up (1).

function createChangeMap(oldImage, newImage, period) {

  var change = oldImage.multiply(10)
    .add(newImage)
    .rename('transition')
    .toInt16()
    .clip(roi);

  print(period + ' transition image:', change);

  return change;
}

var change1995_2005 = createChangeMap(
  lulc1995,
  lulc2005,
  '1995 to 2005'
);

var change2005_2015 = createChangeMap(
  lulc2005,
  lulc2015,
  '2005 to 2015'
);

var change2015_2025 = createChangeMap(
  lulc2015,
  lulc2025,
  '2015 to 2025'
);


// Display transition maps.
// The numerical codes are interpreted using the
// transition-code explanation above.

Map.addLayer(
  change1995_2005,
  {min: 0, max: 44, palette: [
    '2878B5', 'D7191C', 'F2C14E', 'A6D96A', '1A9641'
  ]},
  'Transitions 1995-2005',
  false
);

Map.addLayer(
  change2005_2015,
  {min: 0, max: 44, palette: [
    '2878B5', 'D7191C', 'F2C14E', 'A6D96A', '1A9641'
  ]},
  'Transitions 2005-2015',
  false
);

Map.addLayer(
  change2015_2025,
  {min: 0, max: 44, palette: [
    '2878B5', 'D7191C', 'F2C14E', 'A6D96A', '1A9641'
  ]},
  'Transitions 2015-2025',
  false
);


// ------------------------------------------------
// 14. EXPORT CLASSIFIED MAPS TO GOOGLE DRIVE
// ------------------------------------------------

Export.image.toDrive({
  image: lulc1995,
  description: 'Kirinyaga_LULC_1995',
  folder: 'Kirinyaga_LULC',
  fileNamePrefix: 'Kirinyaga_LULC_1995',
  region: roi,
  scale: 30,
  maxPixels: 1e13
});

Export.image.toDrive({
  image: lulc2005,
  description: 'Kirinyaga_LULC_2005',
  folder: 'Kirinyaga_LULC',
  fileNamePrefix: 'Kirinyaga_LULC_2005',
  region: roi,
  scale: 30,
  maxPixels: 1e13
});

Export.image.toDrive({
  image: lulc2015,
  description: 'Kirinyaga_LULC_2015',
  folder: 'Kirinyaga_LULC',
  fileNamePrefix: 'Kirinyaga_LULC_2015',
  region: roi,
  scale: 30,
  maxPixels: 1e13
});

Export.image.toDrive({
  image: lulc2025,
  description: 'Kirinyaga_LULC_2025',
  folder: 'Kirinyaga_LULC',
  fileNamePrefix: 'Kirinyaga_LULC_2025',
  region: roi,
  scale: 30,
  maxPixels: 1e13
});


// ------------------------------------------------
// 15. EXPORT CHANGE MAPS
// ------------------------------------------------

Export.image.toDrive({
  image: change1995_2005,
  description: 'Kirinyaga_Change_1995_2005',
  folder: 'Kirinyaga_LULC',
  fileNamePrefix: 'Kirinyaga_Change_1995_2005',
  region: roi,
  scale: 30,
  maxPixels: 1e13
});

Export.image.toDrive({
  image: change2005_2015,
  description: 'Kirinyaga_Change_2005_2015',
  folder: 'Kirinyaga_LULC',
  fileNamePrefix: 'Kirinyaga_Change_2005_2015',
  region: roi,
  scale: 30,
  maxPixels: 1e13
});

Export.image.toDrive({
  image: change2015_2025,
  description: 'Kirinyaga_Change_2015_2025',
  folder: 'Kirinyaga_LULC',
  fileNamePrefix: 'Kirinyaga_Change_2015_2025',
  region: roi,
  scale: 30,
  maxPixels: 1e13
});


// ------------------------------------------------
// 16. EXPORT AREA STATISTICS AS CSV
// ------------------------------------------------

Export.table.toDrive({
  collection: allStatistics,
  description: 'Kirinyaga_LULC_Area_Statistics',
  folder: 'Kirinyaga_LULC',
  fileNamePrefix: 'Kirinyaga_LULC_Area_Statistics',
  fileFormat: 'CSV'
});


// ------------------------------------------------
// 17. FINAL INFORMATION
// ------------------------------------------------

print('======================================');
print('KIRINYAGA LULC ANALYSIS');
print('======================================');

print('Study years: 1995, 2005, 2015, 2025');

print('Class 0: Water');
print('Class 1: Built-up');
print('Class 2: Cropland');
print('Class 3: Grassland / Shrubland');
print('Class 4: Forest');

print('Classification method: Random Forest');
print('Spatial resolution: 30 metres');

print('Preliminary classification complete.');
print('Check all image counts and class distributions.');
print('Export tasks are available in the Tasks tab.');
