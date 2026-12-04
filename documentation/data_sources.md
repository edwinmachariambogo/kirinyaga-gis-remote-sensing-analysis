\# DATA SOURCE REGISTER



\## Integrated Climate Change Analysis Using GIS and Remote Sensing — Kirinyaga County, Kenya



\## 1. Purpose



This register documents the datasets identified and used in the Kirinyaga County climate-change analysis project.



It records the reported source, temporal coverage, spatial resolution or measurement unit, data format, analytical application and verification status.



The register distinguishes between:



\- Sources identified in the three-part project report.

\- Datasets explicitly identified in the Google Earth Engine scripts.

\- Source details that still require verification.



This distinction is necessary to maintain data provenance and reproducibility.



\## 2. Administrative and Reference Data



| Dataset | Reported source | Coverage / resolution | Format | Application | Verification status |

|---|---|---|---|---|---|

| Kirinyaga County boundary | IEBC / Survey of Kenya / GADM / KNBS listed in Part 1; FAO GAUL Level 2 used in GEE boundary scripts | County administrative polygon | Shapefile / vector | Study-area definition, clipping and spatial analysis | Actual authoritative source of the final boundary file should be documented |

| Central Kenya counties boundary | FAO GAUL administrative boundaries in GEE workflow | Kiambu, Murang'a, Nyeri, Kirinyaga and Nyandarua | Vector features | Regional administrative context and mapping | Script identifies the five counties; exported output should retain source metadata |



\*\*Important:\*\* The report lists several possible providers for the county boundary, while the GEE boundary scripts use FAO GAUL 2015 Level 2. The final portfolio should identify the actual source of the boundary file used in the final ArcGIS Pro project.



\## 3. Climate Datasets



| Dataset | Reported source / product | Temporal coverage | Resolution / unit | Application | Verification status |

|---|---|---|---|---|---|

| Annual rainfall statistical series | CHIRPS v2.0 / NASA POWER listed in Part 1 | 1996–2025 | Annual total, mm/year | Climate trend analysis | Exact source of the original 30-year table remains unconfirmed |

| Annual temperature statistical series | ERA5-Land / NASA POWER Reanalysis listed in Part 1 | 1996–2025 | Annual mean air temperature, °C | Climate trend analysis | Exact source of the original 30-year table remains unconfirmed |

| CHIRPS Daily precipitation | UCSB Climate Hazards Center CHIRPS Daily, used in GEE scripts | Selected years including 1996, 2005, 2015 and 2025 in the temperature/rainfall script; 2000, 2010 and 2020 in the MODIS script | Daily precipitation, mm | Annual rainfall totals and spatial rainfall analysis | Dataset identified in scripts; exported outputs and exact script settings should be archived |

| ERA5-Land Daily Aggregated | ECMWF / Copernicus ERA5-Land Daily Aggregated, used in GEE script | 1996, 2005, 2015 and 2025 | 2 m air temperature, converted from Kelvin to °C | Annual mean air-temperature analysis and endpoint change mapping | Script identifies the collection and variable; this is not the same measurement as MODIS land-surface temperature |

| MODIS Terra Land Surface Temperature | MODIS Terra MOD11A2 Version 6.1 | 2000, 2010 and 2020 | Nominal 1 km; daytime land-surface temperature | Selected-year land-surface temperature mapping | Dataset identified in script; basic mandatory quality-bit filtering is applied |



\### Climate data interpretation notes



1\. The 30-year statistical series in Part 2 must not be assumed to have been generated directly from the selected-year GEE scripts.

2\. The CHIRPS Daily script calculates annual rainfall by summing daily precipitation observations.

3\. The ERA5-Land script calculates annual mean 2 m air temperature and converts Kelvin to Celsius.

4\. MODIS MOD11A2 measures land-surface temperature, not 2 m air temperature.

5\. The three climate products have different measurement characteristics, temporal coverage and spatial resolutions. They should not be treated as interchangeable.

6\. The Part 2 rainfall indicator is an annual rainfall total divided by 12. It is an average monthly equivalent, not a record of actual monthly observations.



\## 4. Population and Demographic Datasets



| Dataset | Source | Temporal coverage | Resolution / unit | Format | Application | Verification status |

|---|---|---|---|---|---|---|

| Census population totals | Kenya National Bureau of Statistics (KNBS), 2019 census publication | 1999, 2009 and 2019 | Population counts | Tabular / CSV | Population growth and demographic context | Report identifies the source; original tables should be retained |

| Population density | WorldPop Global High Resolution Population Denominators Project | 2005, 2015 and 2025 | 100 m gridded population data | GeoTIFF | Population-density mapping and spatial exposure context | Report identifies WorldPop; exact product version and download records should be archived |

| Population data processed through GEE | Google Earth Engine | Selected census years as documented in Part 1 | Population totals | Tabular output | Demographic compilation | Exact dataset identifier and extraction script are not specified in the report |



\### Demographic interpretation notes



\- Census totals and gridded population-density surfaces represent different data types.

\- Population totals describe the number of people recorded in a census.

\- WorldPop surfaces provide spatially distributed population estimates.

\- Differences between census totals and gridded estimates should be interpreted with reference to the products' respective methodologies and reference years.



\## 5. Satellite Remote-Sensing Datasets



| Dataset | Provider / platform | Temporal coverage | Spatial resolution | Format | Application | Verification status |

|---|---|---|---|---|---|---|

| Landsat 5 TM | USGS / NASA; Google Earth Engine Collection 2 Level 2 | 1995 / 1996 and 2005, depending on analysis | 30 m optical multispectral | GeoTIFF / image collection | Historical land-cover and NDVI analysis | Script uses Landsat 5 for 1995 NDVI and 1995 LULC |

| Landsat 7 ETM+ | USGS / NASA; Google Earth Engine Collection 2 Level 2 | 2005 | 30 m optical multispectral | GeoTIFF / image collection | Historical land-cover and NDVI analysis | Script uses Landsat 7 for 2005 NDVI; LULC script uses Landsat 7 |

| Landsat 8 OLI | USGS / NASA; Google Earth Engine Collection 2 Level 2 | 2015 and 2025 | 30 m optical multispectral | GeoTIFF / image collection | LULC and NDVI classification | Identified in GEE scripts |

| Landsat 9 OLI-2 | USGS / NASA; Google Earth Engine Collection 2 Level 2 | 2025 | 30 m optical multispectral | GeoTIFF / image collection | Additional 2025 LULC imagery | Included in the LULC script; not included in the reviewed 2025 NDVI sensor selection |



\### Satellite imagery preparation



The reported project imagery was selected within the 1 January–31 March seasonal window to support temporal comparison.



The GEE scripts use Landsat Collection 2 Level 2 surface-reflectance imagery and apply quality masking and reflectance scaling before spectral analysis.



The reviewed LULC workflow uses:



\- QA\_PIXEL cloud and cloud-shadow masking.

\- QA\_RADSAT masking.

\- Surface-reflectance scaling.

\- NDVI, MNDWI and NDBI spectral indices.

\- Random Forest classification.



The NDVI workflow uses red and near-infrared reflectance to calculate vegetation greenness.



\*\*Temporal note:\*\* Part 1 initially identifies 1996 as the earliest satellite epoch. Part 3 uses 1995 because of reported 1996 scene gaps. The GEE LULC and NDVI scripts also use 1995. The final portfolio should consistently describe 1995 as the baseline for the Part 3 LULC and NDVI analysis.



\## 6. Derived Analytical Outputs



The following are project-generated products rather than original external datasets.



| Derived output | Input dataset | Period | Application |

|---|---|---|---|

| Annual rainfall maps | CHIRPS Daily | Selected benchmark years | Spatial rainfall analysis |

| Annual mean air-temperature maps | ERA5-Land | Selected benchmark years | Temperature distribution and change |

| MODIS daytime LST maps | MODIS Terra MOD11A2 | 2000, 2010 and 2020 | Land-surface temperature comparison |

| LULC classified rasters | Landsat imagery | 1995, 2005, 2015 and 2025 | Land-cover distribution and area analysis |

| LULC transition rasters | Classified LULC maps | 1995–2005, 2005–2015 and 2015–2025 | Post-classification change detection |

| NDVI rasters | Landsat imagery | 1995, 2005, 2015 and 2025 | Vegetation greenness analysis |

| NDVI change raster | NDVI 1995 and NDVI 2025 | 1995–2025 | Vegetation-change assessment |

| Vegetation-change classification | NDVI difference | 1995–2025 | Vegetation increase, stability and decrease |

| Water-resource impact raster | Project GEE sectoral model | Part 3 | Relative water-resource pressure |

| Agricultural impact raster | Project GEE sectoral model | Part 3 | Relative agricultural pressure |

| Biodiversity impact raster | Project GEE sectoral model | Part 3 | Relative biodiversity pressure |



\## 7. Coordinate Reference System and Spatial Resolution



The Part 3 report specifies:



\*\*WGS 1984 UTM Zone 37S — EPSG:32737\*\*



This coordinate reference system was used for the reported Part 3 spatial outputs and area calculations.



The reviewed NDVI GEE script specifies EPSG:32637 (UTM Zone 37N). This differs from the CRS documented in the Part 3 report.



The difference must be checked against the actual raster coordinates, county boundary and ArcGIS Pro project before changing or reprojecting any source data.



The main reported raster resolutions are:



| Dataset | Reported / nominal resolution |

|---|---|

| Landsat optical imagery | 30 m |

| WorldPop population density | 100 m |

| MODIS MOD11A2 LST | 1 km nominal |



Different spatial resolutions should be considered when overlaying and comparing datasets.



\## 8. Data Quality and Verification Status



| Item requiring verification | Reason | Recommended action |

|---|---|---|

| Original 30-year rainfall source | Part 1 lists CHIRPS / NASA POWER; Part 2 does not identify the exact original product | Recover the original download, source URL, product identifier and extraction method |

| Original 30-year temperature source | Part 1 lists ERA5-Land / NASA POWER; Part 2 does not identify the exact original product | Recover the original data file and product metadata |

| County boundary provider | Part 1 lists several possible providers; GEE scripts use FAO GAUL | Identify and document the actual boundary used in the final GIS project |

| WorldPop product version | The report gives the provider and 100 m resolution but not the precise product identifier | Record product name, version, reference year and download date |

| Landsat acquisition dates | The report gives seasonal windows but not complete scene identifiers | Export and archive scene IDs, dates, sensor names and cloud metadata |

| NDVI CRS | Reviewed script specifies EPSG:32637 while Part 3 reports EPSG:32737 | Verify raster coordinates and the correct target CRS |

| 2025 NDVI sensor composition | Reviewed NDVI script uses Landsat 8 only, while LULC uses Landsat 8 and 9 | Review sensor consistency and document the final choice |

| LULC classification accuracy | Independent reference validation is not documented in the reviewed script | Obtain independent reference points and prepare a confusion matrix |

| Sectoral model inputs | The thematic maps are described as relative model outputs | Archive model input layers, weights, thresholds and processing settings |

| Mapped area totals | Reported totals differ slightly between some LULC and NDVI outputs | Recalculate from final rasters using a common boundary and projection |



\## 9. Data Management and Reproducibility



For future project updates, retain the following for every external dataset:



1\. Full dataset name and provider.

2\. Dataset collection or product identifier.

3\. Download or processing date.

4\. Temporal coverage and acquisition dates.

5\. Spatial resolution and measurement units.

6\. Coordinate reference system.

7\. Original filename and file format.

8\. Preprocessing operations.

9\. Output filename and storage location.

10\. Relevant GEE script or GIS processing record.



Original downloaded datasets should be kept separate from processed and derived outputs.



The GEE scripts should also be retained with the project so that the processing workflow can be inspected and reproduced.



\## 10. Principal Data References



The following references are identified in the project report or processing workflow. Product-specific citations should be completed after the exact source versions and download records have been verified.



1\. Dedan Kimathi University of Technology (2026). \*GGI 3204 Climate Change Analysis: Semester Practical Assignment Guidelines.\*

2\. Funk, C. et al. (2015). The climate hazards infrared precipitation with stations—a new environmental record for monitoring extremes. \*Scientific Data, 2\*, 150066.

3\. Kenya National Bureau of Statistics (2019). \*2019 Kenya Population and Housing Census, Volume I: Population by County and Sub-County.\*

4\. United States Geological Survey (USGS) and NASA. Landsat missions and Collection 2 Level 2 surface-reflectance products.

5\. WorldPop. Global High Resolution Population Denominators Project.

6\. Google Earth Engine. Earth Engine data catalog and processing platform.

7\. Copernicus Climate Change Service / ECMWF. ERA5-Land climate reanalysis dataset.

8\. NASA LP DAAC. MODIS Terra Land Surface Temperature and Emissivity 8-Day L3 Global 1 km (MOD11A2 Version 6.1).

9\. Climate Hazards Center, University of California, Santa Barbara. CHIRPS precipitation dataset.



\---



\*\*Documentation status:\*\* This register records the sources and products identified in the project report and reviewed processing scripts. Items marked for verification should be resolved before claiming complete data provenance or full reproducibility.

