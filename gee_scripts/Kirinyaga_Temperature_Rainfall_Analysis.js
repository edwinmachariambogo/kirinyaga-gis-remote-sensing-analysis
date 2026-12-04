
/************************************************************
 KIRINYAGA COUNTY STUDY AREA
************************************************************/

// Load administrative boundaries - Level 2
var counties = ee.FeatureCollection(
  'FAO/GAUL/2015/level2'
);

// Select Kirinyaga County
var kirinyaga = counties.filter(
  ee.Filter.eq('ADM2_NAME', 'Kirinyaga')
);

// Display Kirinyaga
Map.centerObject(kirinyaga, 10);

Map.addLayer(
  kirinyaga.style({
    color: 'red',
    fillColor: '00000000',
    width: 2
  }),
  {},
  'Kirinyaga County'
);

// Verify boundary
print('Kirinyaga Study Area:', kirinyaga);
print('Number of features:', kirinyaga.size());

/************************************************************
 2. RAINFALL DATASET - CHIRPS
************************************************************/

// Load CHIRPS daily rainfall
var rainfall = ee.ImageCollection('UCSB-CHG/CHIRPS/DAILY');

// Select the four study years
var years = [1996, 2005, 2015, 2025];

// Generate annual rainfall images
var annualRainfall = years.map(function(year) {

  var startDate = ee.Date.fromYMD(year, 1, 1);
  var endDate = startDate.advance(1, 'year');

  var yearlyRainfall = rainfall
    .filterDate(startDate, endDate)
    .select('precipitation')
    .sum()
    .clip(kirinyaga);

  return yearlyRainfall
    .set('year', year)
    .set('system:time_start', startDate.millis());
});

// Convert annual rainfall images into ImageCollection
var rainfallCollection = ee.ImageCollection.fromImages(
  annualRainfall
);

// Check results
print('Annual Rainfall Collection:', rainfallCollection);
print('Number of rainfall maps:', rainfallCollection.size());

/************************************************************
 3. TEMPERATURE DATASET - ERA5 LAND
************************************************************/

// Load ERA5-Land daily data
var temperature = ee.ImageCollection(
  'ECMWF/ERA5_LAND/DAILY_AGGR'
);

// Generate annual mean temperature images
var annualTemperature = years.map(function(year) {

  var startDate = ee.Date.fromYMD(year, 1, 1);
  var endDate = startDate.advance(1, 'year');

  var yearlyTemperature = temperature
    .filterDate(startDate, endDate)
    .select('temperature_2m')
    .mean()
    .subtract(273.15)
    .clip(kirinyaga);

  return yearlyTemperature
    .rename('Mean_Temperature_C')
    .set('year', year)
    .set('system:time_start', startDate.millis());
});

// Convert to ImageCollection
var temperatureCollection = ee.ImageCollection.fromImages(
  annualTemperature
);

// Check results
print('Annual Temperature Collection:', temperatureCollection);
print('Number of temperature maps:', temperatureCollection.size());

/************************************************************
 4. VISUALIZATION PARAMETERS
************************************************************/

// Rainfall visualization (mm)
var rainfallVis = {
  min: 400,
  max: 1800,
  palette: ['white', 'yellow', 'orange', 'blue', 'darkblue']
};

// Temperature visualization (°C)
var temperatureVis = {
  min: 10,
  max: 30,
  palette: ['blue', 'cyan', 'yellow', 'orange', 'red']
};

/************************************************************
 5. DISPLAY ANNUAL MAPS
************************************************************/

// Display annual temperature maps
years.forEach(function(year) {
  var image = temperatureCollection
    .filter(ee.Filter.eq('year', year))
    .first();

  Map.addLayer(
    image,
    temperatureVis,
    'Temperature ' + year,
    false
  );
});

// Display annual rainfall maps
years.forEach(function(year) {
  var image = rainfallCollection
    .filter(ee.Filter.eq('year', year))
    .first();

  Map.addLayer(
    image,
    rainfallVis,
    'Rainfall ' + year,
    false
  );
});
// Check temperature values for 1996
var temp1996 = temperatureCollection
  .filter(ee.Filter.eq('year', 1996))
  .first();

print('Temperature 1996 statistics:',
  temp1996.reduceRegion({
    reducer: ee.Reducer.minMax(),
    geometry: kirinyaga.geometry(),
    scale: 11132,
    maxPixels: 1e9
  })
);


/************************************************************
 6. ANNUAL CLIMATE STATISTICS FOR ALL FOUR YEARS
************************************************************/

years.forEach(function(year) {

  // Select annual rainfall image
  var rainImage = rainfallCollection
    .filter(ee.Filter.eq('year', year))
    .first();

  // Calculate county-wide rainfall statistics
  var rainStats = rainImage.reduceRegion({
    reducer: ee.Reducer.mean().combine({
      reducer2: ee.Reducer.minMax(),
      sharedInputs: true
    }),
    geometry: kirinyaga.geometry(),
    scale: 5566,
    maxPixels: 1e9,
    bestEffort: true
  });

  print('Rainfall statistics ' + year, rainStats);


  // Select annual temperature image
  var tempImage = temperatureCollection
    .filter(ee.Filter.eq('year', year))
    .first();

  // Calculate county-wide temperature statistics
  var tempStats = tempImage.reduceRegion({
    reducer: ee.Reducer.mean().combine({
      reducer2: ee.Reducer.minMax(),
      sharedInputs: true
    }),
    geometry: kirinyaga.geometry(),
    scale: 11132,
    maxPixels: 1e9,
    bestEffort: true
  });

  print('Temperature statistics ' + year, tempStats);

});


/************************************************************
 7. CLIMATE CHANGE DETECTION: 1996–2025
************************************************************/

// Retrieve 1996 and 2025 rainfall images
var rainfall1996 = rainfallCollection
  .filter(ee.Filter.eq('year', 1996))
  .first();

var rainfall2025 = rainfallCollection
  .filter(ee.Filter.eq('year', 2025))
  .first();

// Calculate rainfall change
var rainfallChange = rainfall2025
  .subtract(rainfall1996)
  .rename('Rainfall_Change_mm')
  .clip(kirinyaga);

// Retrieve 1996 and 2025 temperature images
var temperature1996 = temperatureCollection
  .filter(ee.Filter.eq('year', 1996))
  .first();

var temperature2025 = temperatureCollection
  .filter(ee.Filter.eq('year', 2025))
  .first();

// Calculate temperature change
var temperatureChange = temperature2025
  .subtract(temperature1996)
  .rename('Temperature_Change_C')
  .clip(kirinyaga);


// Display rainfall change map
Map.addLayer(
  rainfallChange,
  {
    min: -600,
    max: 600,
    palette: ['blue', 'white', 'red']
  },
  'Rainfall Change 1996–2025',
  false
);

// Display temperature change map
Map.addLayer(
  temperatureChange,
  {
    min: -2,
    max: 2,
    palette: ['blue', 'white', 'red']
  },
  'Temperature Change 1996–2025',
  false
);


// Calculate rainfall change statistics
print('Rainfall Change Statistics 1996–2025',
  rainfallChange.reduceRegion({
    reducer: ee.Reducer.mean().combine({
      reducer2: ee.Reducer.minMax(),
      sharedInputs: true
    }),
    geometry: kirinyaga.geometry(),
    scale: 5566,
    maxPixels: 1e9,
    bestEffort: true
  })
);


// Calculate temperature change statistics
print('Temperature Change Statistics 1996–2025',
  temperatureChange.reduceRegion({
    reducer: ee.Reducer.mean().combine({
      reducer2: ee.Reducer.minMax(),
      sharedInputs: true
    }),
    geometry: kirinyaga.geometry(),
    scale: 11132,
    maxPixels: 1e9,
    bestEffort: true
  })
);


/************************************************************
 8. EXPORT CLIMATE CHANGE RASTERS
************************************************************/

Export.image.toDrive({
  image: rainfallChange,
  description: 'Kirinyaga_Rainfall_Change_1996_2025',
  folder: 'Kirinyaga_Climate_Exports',
  fileNamePrefix: 'Kirinyaga_Rainfall_Change_1996_2025',
  region: kirinyaga.geometry(),
  scale: 5566,
  maxPixels: 1e13,
  fileFormat: 'GeoTIFF'
});

Export.image.toDrive({
  image: temperatureChange,
  description: 'Kirinyaga_Temperature_Change_1996_2025',
  folder: 'Kirinyaga_Climate_Exports',
  fileNamePrefix: 'Kirinyaga_Temperature_Change_1996_2025',
  region: kirinyaga.geometry(),
  scale: 11132,
  maxPixels: 1e13,
  fileFormat: 'GeoTIFF'
});

