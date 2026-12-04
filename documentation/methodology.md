\# METHODOLOGY



\## Integrated Climate Change Analysis Using GIS and Remote Sensing — Kirinyaga County, Kenya



\## 1. Introduction



This document describes the methodology used in the three stages of the Kirinyaga County climate change analysis project. The study integrates climatic records, demographic information, satellite remote sensing and Geographic Information Systems (GIS) to examine climate indicators, land-use and land-cover dynamics, vegetation changes and potential climate-related pressures on selected environmental sectors.



The work was organized into three milestones:



1\. Data collection, preparation and preliminary outputs.

2\. Climate trend analysis and climate indicators.

3\. Land-use and land-cover classification, vegetation-change detection and sectoral impact mapping.



Google Earth Engine (GEE), ArcGIS Pro and ENVI were used in the reported analytical workflow.



\## 2. Study Area



The study covers Kirinyaga County, Kenya, located on the southern slopes of Mount Kenya. The county includes high-altitude mountain and forest environments in the north, agricultural landscapes across the middle elevations and relatively drier lowland environments towards the south.



The county boundary served as the common spatial reference for preparing and clipping the datasets.



For the Part 3 spatial outputs, the report specifies WGS 1984 UTM Zone 37S (EPSG:32737), which was used for spatial analysis and area calculations.



\## 3. Data Collection and Preparation — Part 1



\### 3.1 Administrative Boundary Preparation



The Kirinyaga County administrative boundary was acquired and prepared as the main study-area reference layer.



The boundary was used to:



\- Define the geographical extent of the analysis.

\- Clip raster datasets to the county.

\- Provide a common spatial reference for the thematic outputs.

\- Support spatial comparison and area calculations.



The report identifies the county boundary as the master spatial mask for the project.



\### 3.2 Climate Data Collection



Annual rainfall and annual mean temperature records covering 1996–2025 were assembled for the preliminary climate assessment.



The rainfall dataset was recorded in millimetres per year (mm/year), while temperature was recorded in degrees Celsius (°C).



The Part 1 report identifies CHIRPS v2.0 / NASA POWER for rainfall and ERA5-Land / NASA POWER reanalysis for temperature. However, the exact original provider and product used to generate the 30-year tabular series were not established in the supplied Part 2 report. The original source metadata therefore requires confirmation before the series is independently reproduced.



\### 3.3 Demographic Data Collection



Two demographic data categories were included:



\- Kenya National Bureau of Statistics (KNBS) census population totals for 1999, 2009 and 2019.

\- WorldPop gridded population-density datasets for 2005, 2015 and 2025, reported at 100 m spatial resolution.



The population totals provided demographic context, while the gridded datasets supported spatial examination of population distribution.



These two data types were treated as distinct indicators: population totals describe the number of people, whereas population-density rasters describe their estimated spatial distribution.



\### 3.4 Landsat Satellite Imagery



Multi-temporal Landsat imagery was assembled for the remote-sensing analysis.



The Part 1 report identifies four benchmark epochs:



\- 1996

\- 2005

\- 2015

\- 2025



The reported acquisition window was 1 January to 31 March, intended to maintain a comparable seasonal period and reduce cloud obstruction and seasonal differences.



The imagery was reported at approximately 30 m spatial resolution.



The Part 3 analysis subsequently used 1995 rather than 1996 as the earliest LULC and NDVI epoch because of the reported 1996 scene gaps. Consequently, the climate and satellite analysis periods are not identical.



\### 3.5 Data Quality Assessment



The preliminary quality assessment considered:



\- Temporal completeness and chronological alignment.

\- Spatial coverage and coordinate-reference consistency.

\- Suitability of spatial resolution.

\- Data formats and metadata documentation.



The report describes the county boundary as the master clipping mask and identifies the need to harmonize Arc 1960 and WGS 84 coordinate references before overlay analysis.



\## 4. Climate Trend Analysis — Part 2



\### 4.1 Climate Series



Part 2 used 30 annual rainfall and temperature observations covering 1996–2025.



The rainfall observations were originally expressed as annual totals. Each annual total was divided by 12 to calculate an average monthly rainfall equivalent:



\*\*Average monthly rainfall equivalent = Annual rainfall total / 12\*\*



This conversion produces an average monthly equivalent in mm/month. It does not represent actual rainfall measurements for individual months or describe seasonal rainfall distribution.



Temperature observations were treated as annual average temperatures in degrees Celsius.



\### 4.2 Descriptive Statistical Analysis



The climate series were examined using descriptive statistics to characterize central tendency and variability.



The reported measures included:



\- Mean.

\- Median.

\- Minimum and maximum values.

\- Sample standard deviation.

\- Coefficient of variation.



The coefficient of variation was used to express relative variability:



\*\*CV = (Sample standard deviation / Mean) × 100\*\*



Minimum and maximum observations were also associated with their respective years.



\### 4.3 Linear Regression Analysis



Least-squares linear regression was used to estimate the direction and magnitude of the temporal trend in each climate indicator.



Calendar year was used as the independent variable, while the corresponding rainfall or temperature observation was used as the dependent variable.



The analysis reported:



\- Regression slope.

\- Direction of the fitted trend.

\- Coefficient of determination (R²).



The R² value describes the proportion of variation represented by the fitted straight-line model. It is not, by itself, a statistical significance test or evidence of climate attribution.



\### 4.4 Spatial Temperature Mapping



Part 2 also presented temperature distribution maps for 2000, 2010 and 2020.



These maps were used to examine the spatial distribution of mapped temperature classes across the county.



The report describes a broad contrast between relatively lower mapped temperature classes in the northern areas and higher mapped classes across parts of the central and southern county.



The maps are interpreted qualitatively because the supplied map legends do not establish sufficiently consistent numerical class boundaries for precise pixel-by-pixel temperature comparison.



\## 5. Land-Use and Land-Cover Analysis — Part 3



\### 5.1 Image Preparation



Multi-temporal Landsat imagery was used to examine land-cover conditions in 1995, 2005, 2015 and 2025.



The reported workflow involved cloud-filtered imagery, preparation of county-level image composites and classification into five land-cover categories.



Google Earth Engine was used for satellite-image processing and classification, while ArcGIS Pro supported spatial processing, presentation and mapping.



\### 5.2 Land-Cover Classification



Five land-cover categories were used:



| Class | Land-cover category |

|---|---|

| 0 | Water |

| 1 | Built-up |

| 2 | Cropland |

| 3 | Grassland/Shrubland |

| 4 | Forest |



The classification outputs were used to examine the spatial distribution of land-cover categories across the four benchmark years.



Area statistics were calculated in square kilometres and percentage shares were used to describe the relative contribution of each class to the mapped area.



\### 5.3 Post-Classification Change Detection



Land-cover change was examined by comparing classified maps from successive benchmark years.



The three comparison intervals were:



\- 1995–2005.

\- 2005–2015.

\- 2015–2025.



The analysis considered class persistence, gross gains, gross losses and net area changes.



Transition analysis was used to identify conversions between land-cover categories and to examine the spatial distribution of landscape change.



\## 6. NDVI and Vegetation-Change Analysis



\### 6.1 Normalized Difference Vegetation Index



NDVI was calculated from the red and near-infrared spectral bands of the Landsat imagery.



The formula used was:



\*\*NDVI = (NIR − Red) / (NIR + Red)\*\*



NDVI provides an indicator of vegetation greenness and relative vegetation condition.



The analysis covered 1995, 2005, 2015 and 2025.



\### 6.2 Vegetation-Change Detection



Vegetation change was examined through multi-temporal NDVI comparison, particularly the difference between the 2025 and 1995 NDVI outputs.



The resulting change surface was classified into three categories:



1\. Vegetation decrease.

2\. Relatively stable vegetation.

3\. Vegetation increase.



The report's classification describes the spatial distribution and area of these categories across the mapped county extent.



The vegetation-change classes are analytical categories based on NDVI differences. They should not be interpreted as direct measurements of biodiversity, crop yield or ecological restoration.



\## 7. Sectoral Climate-Related Impact Mapping



\### 7.1 General Approach



Three thematic impact assessments were prepared to examine potential climate-related pressures on:



\- Water resources.

\- Agriculture.

\- Biodiversity.



The report identifies Google Earth Engine as the platform used to generate the sectoral impact rasters and ArcGIS Pro as the environment used for subsequent spatial preparation and cartographic presentation.



\### 7.2 GIS Processing and Classification



The impact rasters were exported for GIS processing and clipped to the Kirinyaga County boundary.



The report describes background values of zero being assigned to NoData during the preparation of the thematic outputs.



Four relative impact categories were used:



| Class code | Category | Map colour |

|---|---|---|

| 1 | Low | Green |

| 2 | Moderate | Yellow |

| 3 | High | Orange |

| 4 | Very High | Red |



These categories represent relative spatial exposure and environmental pressure within the respective model outputs.



\### 7.3 Water Resources



The water-resource assessment was used to identify areas with comparatively higher or lower mapped environmental pressure.



The report highlights upper Mount Kenya headwater areas as important zones for further catchment, riparian and water-quality investigation.



The thematic output is not a direct measurement of river discharge, groundwater recharge or water availability.



\### 7.4 Agriculture



The agricultural impact map was used to identify areas with comparatively elevated modelled pressure.



The report discusses the relevance of rainfall variability and the temperature trend to agricultural sensitivity, particularly in transitional and upper-elevation farming environments.



The output does not directly measure crop yield loss or farm-level economic damage.



\### 7.5 Biodiversity



The biodiversity impact map was used to identify areas of relative environmental pressure that may require ecological monitoring.



The report highlights upper Mount Kenya ecosystems as important areas for further investigation.



The output is not a direct measurement of species abundance, species richness or habitat condition from field surveys.



\## 8. GIS Integration and Cartographic Production



ArcGIS Pro was used to organize and prepare the spatial outputs for presentation.



The reported workflow included:



\- Clipping raster outputs to the county boundary.

\- Applying the specified coordinate reference system.

\- Preparing thematic symbology.

\- Calculating and presenting area statistics.

\- Preparing standardized thematic maps and layouts.



The Part 3 report specifies WGS 1984 UTM Zone 37S (EPSG:32737) for its spatial outputs and area calculations.



The final maps were intended to communicate the spatial patterns of land cover, vegetation change and sectoral impact categories.



\## 9. Software and Platforms



| Software / platform | Reported application |

|---|---|

| Google Earth Engine | Satellite-image processing, remote-sensing analysis and sectoral impact modelling |

| ArcGIS Pro | Spatial clipping, GIS integration, area analysis, map symbolization and layout production |

| ENVI | Spectral-index and change-detection workflows identified in the Part 3 report |

| Landsat | Multi-temporal optical satellite imagery |

| CHIRPS / climate records | Rainfall information identified in the project data inventory |

| ERA5-Land / climate records | Temperature information identified in the project data inventory |



The exact source product and processing lineage of the original 30-year climate table remain to be verified separately.



\## 10. Methodological Limitations



The following limitations are important when interpreting the results:



1\. \*\*Climate-data provenance:\*\* The exact original provider and product metadata for the 1996–2025 tabular climate series were not identified in the supplied Part 2 report.



2\. \*\*Rainfall conversion:\*\* Dividing annual rainfall totals by 12 produces average monthly equivalents, not actual monthly observations. The resulting series cannot describe rainy-season timing, dry spells or rainfall intensity.



3\. \*\*Satellite observation intervals:\*\* Four benchmark years provide snapshots of long-term change but do not capture all seasonal or short-term environmental variations.



4\. \*\*Sensor and acquisition differences:\*\* Landsat sensor characteristics, scene dates, cloud conditions and seasonal differences can affect comparisons between years.



5\. \*\*Classification accuracy:\*\* Independent reference data and field validation are required to establish the reliability of land-cover classifications using formal accuracy measures.



6\. \*\*NDVI interpretation:\*\* NDVI represents vegetation greenness and does not directly measure species diversity, crop productivity or ecosystem health.



7\. \*\*Sectoral impact interpretation:\*\* The impact maps represent relative modelled exposure and environmental pressure rather than direct field measurements of hydrological, agricultural or biodiversity losses.



8\. \*\*Climate attribution:\*\* The observed environmental changes may reflect interacting climatic and human influences. The project does not establish that climate change alone caused the mapped land-cover or vegetation changes.



9\. \*\*Spatial comparison:\*\* The mapped area values reported for some outputs differ slightly. Final area totals should be reconciled against the source rasters and study-area boundary before formal publication.



\## 11. Conclusion



The project adopted an integrated GIS and remote-sensing approach to examine climatic indicators, demographic context, land-cover transitions, vegetation greenness and potential sectoral pressures in Kirinyaga County.



The three milestones established a sequence from data preparation to statistical climate analysis and spatial environmental assessment.



Combining multi-source datasets and geospatial tools provides a useful baseline for environmental monitoring, catchment management, agricultural planning and further climate adaptation research.



Further work should prioritize verification of original climate-data metadata, independent land-cover accuracy assessment, consistent satellite preprocessing and field validation of the sectoral impact outputs.

