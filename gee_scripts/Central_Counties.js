
// ======================================================
// EXTRACT KIRINYAGA COUNTY AND FORMER CENTRAL PROVINCE
// DATASET: FAO GAUL 2015 LEVEL 2
// OUTPUT: ESRI SHAPEFILES
// ======================================================


// 1. LOAD KENYA COUNTY BOUNDARIES

var counties = ee.FeatureCollection(
  'FAO/GAUL/2015/level2'
).filter(
  ee.Filter.eq('ADM0_NAME', 'Kenya')
);


// 2. DEFINE THE FIVE FORMER CENTRAL PROVINCE COUNTIES

var centralCountyNames = [
  'Kiambu',
  'Murang\'a',
  'Nyeri',
  'Kirinyaga',
  'Nyandarua'
];

var centralCounties = counties.filter(
  ee.Filter.inList('ADM2_NAME', centralCountyNames)
);


// 3. EXTRACT KIRINYAGA COUNTY ONLY

var kirinyaga = counties.filter(
  ee.Filter.eq('ADM2_NAME', 'Kirinyaga')
);


// 4. DISPLAY THE BOUNDARIES

Map.centerObject(centralCounties, 8);

Map.addLayer(
  centralCounties,
  {
    color: 'blue',
    fillColor: '00000000'
  },
  'Former Central Province Counties'
);

Map.addLayer(
  kirinyaga,
  {
    color: 'red',
    fillColor: '00000000',
    width: 3
  },
  'Kirinyaga County Only'
);


// 5. PRINT RESULTS IN THE CONSOLE

print('Kirinyaga boundary:', kirinyaga);

print('Kirinyaga feature count:', kirinyaga.size());

print('Former Central Province counties:', centralCounties);

print('Number of counties found:', centralCounties.size());

print(
  'County names:',
  centralCounties.aggregate_array('ADM2_NAME')
);


// 6. EXPORT KIRINYAGA AS A SHAPEFILE

Export.table.toDrive({
  collection: kirinyaga,
  description: 'Kirinyaga_County_Boundary',
  folder: 'Kenya_Administrative_Boundaries',
  fileNamePrefix: 'Kirinyaga_County_Boundary',
  fileFormat: 'SHP'
});


// 7. EXPORT ALL FIVE CENTRAL PROVINCE COUNTIES

Export.table.toDrive({
  collection: centralCounties,
  description: 'Former_Central_Province_Counties',
  folder: 'Kenya_Administrative_Boundaries',
  fileNamePrefix: 'Former_Central_Province_Counties',
  fileFormat: 'SHP'
});


// 8. EXPORT EACH CENTRAL COUNTY SEPARATELY

centralCountyNames.forEach(function(name) {

  var county = counties.filter(
    ee.Filter.eq('ADM2_NAME', name)
  );

  var safeName = name.replace(/[^a-zA-Z0-9]/g, '');

  Export.table.toDrive({
    collection: county,
    description: safeName + '_County_Boundary',
    folder: 'Kenya_Administrative_Boundaries',
    fileNamePrefix: safeName + '_County_Boundary',
    fileFormat: 'SHP'
  });

});


// ======================================================
// END
// ======================================================
