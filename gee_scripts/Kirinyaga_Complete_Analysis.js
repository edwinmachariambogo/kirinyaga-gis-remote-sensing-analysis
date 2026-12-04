
/***************************************************************
 PROJECT: KIRINYAGA GIS AND REMOTE SENSING
 TASK: EXPORT KIRINYAGA COUNTY AS A SHAPEFILE
 SOURCE: FAO GAUL 2015 LEVEL 2
 OUTPUT: ESRI SHAPEFILE
***************************************************************/

// 1. LOAD FAO ADMINISTRATIVE BOUNDARIES
var counties = ee.FeatureCollection(
  'FAO/GAUL/2015/level2'
);

// 2. EXTRACT KIRINYAGA COUNTY
var kirinyaga = counties.filter(
  ee.Filter.eq('ADM2_NAME', 'Kirinyaga')
);

// 3. CHECK THE EXTRACTED COUNTY
print('Kirinyaga County:', kirinyaga);
print('Number of features:', kirinyaga.size());
print('County attributes:', kirinyaga.first());

// 4. DISPLAY COUNTY
Map.centerObject(kirinyaga, 10);

Map.addLayer(
  kirinyaga.style({
    color: 'FF0000',
    fillColor: '00000000',
    width: 3
  }),
  {},
  'Kirinyaga County Boundary'
);

// 5. EXPORT AS ESRI SHAPEFILE TO GOOGLE DRIVE
Export.table.toDrive({
  collection: kirinyaga,
  description: 'Kirinyaga_County_Shapefile',
  folder: 'Kirinyaga_GIS_Assets',
  fileNamePrefix: 'Kirinyaga_County_Boundary',
  fileFormat: 'SHP'
});

// 6. COMPLETION MESSAGE
print('Kirinyaga County Shapefile export configured.');
print('Check the Tasks tab to start the export.');
