# Integrated Climate Change Analysis Using GIS and Remote Sensing – Kirinyaga County, Kenya



## Project Overview



This project investigates climate variability, land use and land cover (LULC) dynamics, vegetation conditions, and selected sectoral environmental pressures in Kirinyaga County, Kenya.



It integrates Geographic Information Systems (GIS), Remote Sensing, satellite image processing, statistical analysis, and spatial modelling to examine environmental conditions over a multi-decadal period.



The research was undertaken as part of **GGI 3204 – Climate Change Analysis** at **Dedan Kimathi University of Technology (DeKUT)**.



## Study Area



Kirinyaga County is located in central Kenya on the southern slopes of Mount Kenya. The study examines the county's environmental and spatial characteristics, including agricultural landscapes, vegetation cover, water resources, and settlement patterns.



**Coordinate Reference System for Part 3:** WGS 1984 UTM Zone 37S (EPSG:32737).



### Study Area Location Map



![Kirinyaga County Study Area](maps/Study_Area/Kirinyaga_Study_Area_Location_Map.jpg)



*Figure 1: Location of Kirinyaga County, Kenya. Source: Project report.*



## Project Periods



| Analytical component | Study period |

|---|---|

| Climate analysis | 1996–2025 |

| LULC analysis | 1995, 2005, 2015, 2025 |

| NDVI analysis | 1995, 2005, 2015, 2025 |

| MODIS daytime land surface temperature | 2000, 2010, 2020 |



The 1995 satellite baseline was used in Part 3 because of the reported 1996 imagery availability limitations.



## Research Objectives



1. Acquire, prepare, and document climatic, demographic, and satellite datasets.

2. Examine rainfall and temperature variability over the 1996–2025 reporting period.

3. Classify land use and land cover for four benchmark years.

4. Detect land-cover transitions between the selected periods.

5. Assess vegetation conditions using NDVI and vegetation-change classification.

6. Map relative climate-related pressures on water resources, agriculture, and biodiversity.

7. Produce GIS outputs to support environmental interpretation and adaptation planning.



## Datasets



The project documentation identifies the following datasets and platforms:



- FAO Global Administrative Unit Layers (GAUL) 2015 Level 2.

- Landsat Collection 2 Level 2 Surface Reflectance.

- CHIRPS Daily precipitation.

- ERA5-Land climate data.

- MODIS Terra MOD11A2 Version 6.1.

- Kenya National Bureau of Statistics (KNBS) population census information.

- WorldPop gridded population datasets.



The exact original provider and product metadata for the 30-year climate series in Part 2 require further verification. Dataset references in the processing scripts and report are documented separately.



## Analytical Components and Results



### 1. Data Collection and Preparation



Administrative boundaries, climate records, demographic information, and multi-temporal satellite imagery were assembled and prepared for the study area.



### 2. Climate Trend Analysis



Descriptive statistics and linear regression were used to examine the reported 1996–2025 annual climate series.



The rainfall indicator in Part 2 is an average monthly equivalent calculated by dividing annual rainfall totals by 12. It is not a record of actual monthly rainfall observations.



#### Temperature Distribution Maps



The following maps show the spatial temperature distributions presented in the project report.



**2000**



![Temperature Distribution 2000](maps/Climate/Kirinyaga_Temperature_Distribution_2000.jpg)



**2010**



![Temperature Distribution 2010](maps/Climate/Kirinyaga_Temperature_Distribution_2010.jpg)



**2020**



![Temperature Distribution 2020](maps/Climate/Kirinyaga_Temperature_Distribution_2020.jpg)



### 3. Land Use and Land Cover Analysis



Landsat imagery was used to classify five land-cover categories:



- Water

- Built-up

- Cropland

- Grassland/Shrubland

- Forest



Classified maps and transition analyses were prepared for 1995, 2005, 2015, and 2025.



#### Multi-temporal LULC Comparison



![Kirinyaga LULC Comparison](maps/LULC/Kirinyaga_LULC_Comparison_1995_2005_2015_2025.jpg)



*Figure: Land use and land cover comparison for the four study years.*



#### Land-cover Transition Map



![Kirinyaga Land Cover Transition](maps/LULC/Kirinyaga_Land_Cover_Transition_Map.jpg)



*Figure: Spatial representation of land-cover transitions.*



### 4. Vegetation Analysis



The Normalized Difference Vegetation Index (NDVI) was used to examine vegetation greenness.



NDVI maps were prepared for 1995, 2005, 2015, and 2025.



#### NDVI Maps



**1995**



![NDVI 1995](maps/NDVI/Kirinyaga_NDVI_1995.jpg)



**2005**



![NDVI 2005](maps/NDVI/Kirinyaga_NDVI_2005.jpg)



**2015**



![NDVI 2015](maps/NDVI/Kirinyaga_NDVI_2015.jpg)



**2025**



![NDVI 2025](maps/NDVI/Kirinyaga_NDVI_2025.jpg)



#### Vegetation Change Classification



![Vegetation Change Classification](maps/NDVI/Kirinyaga_Vegetation_Change_Classification.jpg)



The 1995–2025 classification identifies three vegetation-change categories:



- Vegetation increase

- Relatively stable vegetation

- Vegetation decrease



### 5. Sectoral Impact Assessment



Three thematic assessments were developed to examine relative environmental pressures:



- Water resources

- Agriculture

- Biodiversity



#### Water Resources



![Water Resources Impact Map](maps/Impact_Assessment/Kirinyaga_Water_Resources_Impact_Map.jpg)



#### Agriculture



![Agricultural Impact Map](maps/Impact_Assessment/Kirinyaga_Agricultural_Impact_Map.jpg)



#### Biodiversity



![Biodiversity Impact Map](maps/Impact_Assessment/Kirinyaga_Biodiversity_Impact_Map.jpg)



**Interpretation note:** The impact maps represent relative spatial exposure and environmental pressure. They do not directly measure crop yield losses, streamflow changes, or species abundance.



## Selected Reported Findings



### Climate Analysis



The Part 2 report records:



| Indicator | Reported result |

|---|---:|

| Mean annual temperature | 18.98 °C |

| Mean derived average monthly rainfall equivalent | 123.27 mm/month |

| Temperature fitted linear slope | +0.0344 °C/year |

| Rainfall fitted linear slope | +0.964 mm/month/year |

| Temperature regression R² | 0.671 |

| Rainfall regression R² | 0.069 |



### Land Use and Land Cover



The Part 3 report records:



| Land-cover class | 1995 area (km²) | 2025 area (km²) |

|---|---:|---:|

| Forest | 472.62 | 943.14 |

| Cropland | 882.20 | 502.79 |



### Vegetation Change



| Vegetation-change category | Area (km²) | Percentage |

|---|---:|---:|

| Increase | 1,103.63 | 74.77% |

| Relatively stable | 297.44 | 20.15% |

| Decrease | 75.05 | 5.08% |



These values are reported analytical outputs and should be interpreted in light of the methodological limitations documented in the report.



## Tools and Technologies



- **Google Earth Engine:** Satellite data processing and geospatial analysis using JavaScript.

- **ArcGIS Pro:** Spatial analysis, cartographic production, and map layouts.

- **ENVI:** Remote sensing and satellite image analysis.

- **Python:** Programming and geospatial data-processing development.

- **GIS and Remote Sensing:** Environmental mapping, spatial modelling, and thematic analysis.



## Repository Structure



```text

KIRINYAGA_PROJECT/

│

├── README.md

│

├── documentation/

│   ├── data_sources.md

│   └── methodology.md

│

├── gee_scripts/

│   ├── Central_Counties.js

│   ├── Kirinyaga_Complete_Analysis.js

│   ├── Kirinyaga_County_Shapefile.js

│   ├── Kirinyaga_LULC_Analysis_1995_2005_2015_2025.js

│   ├── Kirinyaga_MODIS_LST_Data.js

│   ├── Kirinyaga_NDVI_Analysis.js

│   ├── Kirinyaga_Part3_Impact_Maps.js

│   └── Kirinyaga_Temperature_Rainfall_Analysis.js

│

├── maps/

│   ├── Study_Area/

│   ├── Climate/

│   ├── LULC/

│   ├── NDVI/

│   ├── Impact_Assessment/

│   └── SOURCE_NOTES.txt

│

├── python_scripts/

│

└── results/

```



## Methodological Limitations



- LULC classification requires independent reference data for rigorous accuracy assessment.

- NDVI represents vegetation greenness and is not a direct measure of biodiversity or agricultural productivity.

- Climate datasets have different spatial and temporal resolutions.

- MODIS daytime land surface temperature and ERA5-Land 2 m air temperature are different physical measurements.

- The climate trend analysis is descriptive and does not establish causal attribution.

- The impact maps represent relative exposure rather than directly observed sectoral losses.

- Differences in satellite sensors, acquisition conditions, and image processing can influence multi-temporal comparisons.

- Reported mapped-area totals should be interpreted with reference to the valid classified area and the processing methodology.



## Project Contributors



**Edwin Macharia Mbogo**  

BSc Geospatial Information Science and Remote Sensing, Dedan Kimathi University of Technology.



**Collins Owino**  

Project group member and contributor.



Individual responsibilities are documented in the project report.



## Project Purpose



This repository documents the datasets, geospatial processing workflows, analytical scripts, maps, and results developed through the Kirinyaga County climate-change analysis.



It also serves as a professional learning and project portfolio demonstrating the application of GIS and Remote Sensing to environmental assessment.



## Author's GitHub



[Edwin Macharia Mbogo – GitHub](https://github.com/edwinmachariambogo)





