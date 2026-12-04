
// ============================================================
// KIRINYAGA COUNTY CLIMATE ANALYSIS
// ANNUAL RAINFALL AND LAND SURFACE TEMPERATURE
// STUDY YEARS: 2000, 2010 AND 2020
//
// RAINFALL: CHIRPS DAILY
// TEMPERATURE: MODIS TERRA MOD11A2 VERSION 6.1
// ============================================================


// ============================================================
// 1. CONSTRUCT KIRINYAGA COUNTY BOUNDARY
// ============================================================

var counties = ee.FeatureCollection(
  'FAO/GAUL/2015/level2'
);

var kirinyaga = counties.filter(
  ee.Filter.eq('ADM2_NAME', 'Kirinyaga')
);

var studyArea = kirinyaga.geometry();

Map.centerObject(kirinyaga, 10);

Map.addLayer(
  kirinyaga.style({
    color: 'red',
    fillColor: '00000000',
    width: 2
  }),
  {},
  'Kirinyaga County Boundary',
  true
);

print('Kirinyaga County:', kirinyaga.size());


// ============================================================
// 2. DEFINE STUDY YEARS
// ============================================================

var years = [2000, 2010, 2020];

print('Selected Study Years:', years);


// ============================================================
// 3. LOAD CHIRPS DAILY RAINFALL DATA
// ============================================================

var rainfall = ee.ImageCollection(
  'UCSB-CHG/CHIRPS/DAILY'
).filterBounds(studyArea);


// ============================================================
// 4. CALCULATE ANNUAL TOTAL RAINFALL
// ============================================================

var annualRainfall = years.map(function(year) {

  var startDate = ee.Date.fromYMD(year, 1, 1);

  var endDate = startDate.advance(1, 'year');

  var yearlyCollection = rainfall
    .filterDate(startDate, endDate)
    .select('precipitation');

  var yearlyRainfall = yearlyCollection
    .sum()
    .clip(studyArea);

  return yearlyRainfall
    .rename('Annual_Rainfall_mm')
    .set('year', year)
    .set('system:time_start', startDate.millis());

});

var rainfallCollection = ee.ImageCollection.fromImages(
  annualRainfall
);

print(
  'Number of Annual Rainfall Maps:',
  rainfallCollection.size()
);


// ============================================================
// 5. LOAD MODIS TERRA LAND SURFACE TEMPERATURE
// ============================================================

var modis = ee.ImageCollection(
  'MODIS/061/MOD11A2'
).filterBounds(studyArea);


// ============================================================
// 6. CALCULATE ANNUAL MEAN LAND SURFACE TEMPERATURE
// ============================================================

var annualTemperature = years.map(function(year) {

  var startDate = ee.Date.fromYMD(year, 1, 1);

  var endDate = startDate.advance(1, 'year');

  var yearlyModis = modis
    .filterDate(startDate, endDate);

  // Apply quality control to daytime LST observations.
  var goodQualityLST = yearlyModis.map(function(image) {

    var quality = image.select('QC_Day');

    // Mandatory QA bits 0-1:
    // 00 = good quality.
    var goodPixels = quality
      .bitwiseAnd(3)
      .eq(0);

    // Apply scale factor and convert Kelvin to Celsius.
    var lstCelsius = image
      .select('LST_Day_1km')
      .multiply(0.02)
      .subtract(273.15)
      .updateMask(goodPixels)
      .rename('Mean_LST_C');

    return lstCelsius.copyProperties(
      image,
      ['system:time_start']
    );

  });

  // Calculate annual average daytime land surface temperature.
  var yearlyTemperature = goodQualityLST
    .mean()
    .clip(studyArea);

  return yearlyTemperature
    .rename('Mean_LST_C')
    .set('year', year)
    .set('system:time_start', startDate.millis());

});

var temperatureCollection = ee.ImageCollection.fromImages(
  annualTemperature
);

print(
  'Number of Annual Temperature Maps:',
  temperatureCollection.size()
);


// ============================================================
// 7. CHECK AVAILABLE OBSERVATIONS FOR EACH YEAR
// ============================================================

years.forEach(function(year) {

  var startDate = ee.Date.fromYMD(year, 1, 1);

  var endDate = startDate.advance(1, 'year');

  var rainfallCount = rainfall
    .filterDate(startDate, endDate)
    .size();

  var temperatureCount = modis
    .filterDate(startDate, endDate)
    .size();

  print(
    'Rainfall observations - ' + year,
    rainfallCount
  );

  print(
    'MODIS observations - ' + year,
    temperatureCount
  );

});


// ============================================================
// 8. RAINFALL VISUALIZATION PARAMETERS
// ============================================================

var rainfallVis = {
  min: 500,
  max: 2000,
  palette: [
    'white',
    'lightyellow',
    'yellow',
    'orange',
    'red',
    'darkred'
  ]
};


// ============================================================
// 9. TEMPERATURE VISUALIZATION PARAMETERS
// ============================================================

var temperatureVis = {
  min: 15,
  max: 35,
  palette: [
    'darkblue',
    'blue',
    'cyan',
    'green',
    'yellow',
    'orange',
    'red',
    'darkred'
  ]
};


// ============================================================
// 10. DISPLAY ANNUAL RAINFALL MAPS
// ============================================================

years.forEach(function(year) {

  var image = ee.Image(
    rainfallCollection
      .filter(ee.Filter.eq('year', year))
      .first()
  );

  Map.addLayer(
    image,
    rainfallVis,
    'Rainfall ' + year,
    false
  );

});


// ============================================================
// 11. DISPLAY ANNUAL TEMPERATURE MAPS
// ============================================================

years.forEach(function(year) {

  var image = ee.Image(
    temperatureCollection
      .filter(ee.Filter.eq('year', year))
      .first()
  );

  Map.addLayer(
    image,
    temperatureVis,
    'Temperature ' + year,
    false
  );

});


// ============================================================
// 12. FINAL ANALYSIS SUMMARY
// ============================================================

print('==========================================');

print('KIRINYAGA CLIMATE ANALYSIS');

print('Study Area: Kirinyaga County');

print('Study Years: 2000, 2010, 2020');

print('Rainfall Dataset: CHIRPS Daily');

print('Rainfall Measurement: Annual Total (mm)');

print('Temperature Dataset: MODIS Terra MOD11A2');

print('Temperature Measurement: Annual Mean Daytime LST (°C)');

print('Rainfall Maps: 3');

print('Temperature Maps: 3');

print('==========================================');
