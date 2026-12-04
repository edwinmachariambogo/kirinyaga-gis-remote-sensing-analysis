
/***************************************************************
 PROJECT: KIRINYAGA GIS AND REMOTE SENSING
 TASK: EXTRACT AND EXPORT KIRINYAGA COUNTY
 PLATFORM: GOOGLE EARTH ENGINE
 DATA SOURCE: FAO GAUL 2015 LEVEL 2
 CLOUD PROJECT: spatial-analysis-499811
***************************************************************/


// 1. LOAD FAO ADMINISTRATIVE BOUNDARIES

var counties = ee.FeatureCollection(
  'FAO/GAUL/2015/level2'
);


// 2. EXTRACT KIRINYAGA COUNTY

var kirinyaga = counties.filter(
  ee.Filter.eq('ADM2_NAME', 'Kirinyaga')
);


// 3. DISPLAY COUNTY INFORMATION

print('Kirinyaga County:', kirinyaga);

print('Number of features:', kirinyaga.size());

print('County attributes:', kirinyaga.first());


// 4. EXTRACT COUNTY GEOMETRY

var kirinyagaGeometry = kirinyaga.geometry();


// 5. CALCULATE COUNTY AREA

var countyArea = kirinyagaGeometry
  .area(1)
  .divide(1000000);

print('Kirinyaga County Area (km²):', countyArea);


// 6. DISPLAY COUNTY BOUNDARY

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


// 7. EXPORT TO GOOGLE EARTH ENGINE ASSETS

Export.table.toAsset({
  collection: kirinyaga,
  description: 'Kirinyaga_County_Boundary',
  assetId: 'projects/spatial-analysis-499811/assets/Kirinyaga_County_Boundary'
});


// 8. COMPLETION MESSAGE

print('========================================');
print('KIRINYAGA COUNTY EXTRACTION COMPLETED');
print('Cloud Project: spatial-analysis-499811');
print('Check TASKS to complete asset export.');
print('========================================');
