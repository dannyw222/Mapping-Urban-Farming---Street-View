// Generated from MCE1.xls / MCE2.xls (UTM 10N converted to WGS84).
// Optional per-site fields: heading (0-360), pitch (-90..90), radius (m), viewLat/viewLng (street point to look from), embedUrl.
window.SITE_DATA = {
  "title": "Where To Build BC's Next Farm?",
  "mces": [
    {
      "id": "mce1",
      "label": "MCE 1",
      "description": "Weighted score from grocery-store distance (25%), population density (25%), land cover (33%) and land ownership (17%). Sites are 2,000 m² or larger, outside the Agricultural Land Reserve, and off steep slopes, water, built-up land and conservation/recreation areas.",
      "mapImage": "mce1.png",
      "sites": [
        {
          "rank": 1,
          "name": "Road parcel, plan EPP143824",
          "lat": 49.021992,
          "lng": -122.758777,
          "viewLat": 49.021871,
          "viewLng": -122.757182,
          "score": 4.75,
          "areaM2": 10016,
          "municipality": "Surrey",
          "notes": "Tied MCE rank 1 (final score 4.75). Parcel class: Road, Local Government. Note: this parcel is classed as a road; check suitability before featuring it."
        },
        {
          "rank": 2,
          "name": "PID 017-605-423",
          "lat": 49.215524,
          "lng": -122.983186,
          "score": 4.75,
          "areaM2": 8325,
          "municipality": "Burnaby",
          "notes": "Tied MCE rank 1 (final score 4.75). Parcel class: Subdivision, Local Government."
        },
        {
          "rank": 3,
          "name": "PID 023-604-719",
          "lat": 49.316377,
          "lng": -122.973948,
          "viewLat": 49.316059,
          "viewLng": -122.97222,
          "score": 4.75,
          "areaM2": 2780,
          "municipality": "District of North Vancouver",
          "notes": "Tied MCE rank 1 (final score 4.75). Parcel class: Building Strata, Local Government."
        },
        {
          "rank": 4,
          "name": "PID 009-207-732",
          "lat": 49.221183,
          "lng": -122.905956,
          "score": 4.75,
          "areaM2": 2485,
          "municipality": "New Westminster",
          "notes": "Tied MCE rank 1 (final score 4.75). Parcel class: Subdivision, Local Government."
        },
        {
          "rank": 5,
          "name": "PID 024-097-608",
          "lat": 49.156469,
          "lng": -122.755641,
          "viewLat": 49.155875,
          "viewLng": -122.756626,
          "score": 4.5,
          "areaM2": 9582,
          "municipality": "Surrey",
          "notes": "Tied MCE rank 2 (final score 4.50). Parcel class: Subdivision, Local Government."
        },
        {
          "rank": 6,
          "name": "PID 004-287-568",
          "lat": 49.198517,
          "lng": -122.899386,
          "score": 4.5,
          "areaM2": 7688,
          "municipality": "Surrey",
          "notes": "Tied MCE rank 2 (final score 4.50). Parcel class: Subdivision, Local Government."
        },
        {
          "rank": 7,
          "name": "PID 003-462-684",
          "lat": 49.203702,
          "lng": -122.917138,
          "score": 4.5,
          "areaM2": 3964,
          "municipality": "New Westminster",
          "notes": "Tied MCE rank 2 (final score 4.50). Parcel class: Subdivision, Local Government."
        },
        {
          "rank": 8,
          "name": "PID 003-463-591",
          "lat": 49.193004,
          "lng": -123.085626,
          "score": 4.5,
          "areaM2": 2346,
          "municipality": "Richmond",
          "notes": "Tied MCE rank 2 (final score 4.50). Parcel class: Subdivision, Local Government."
        },
        {
          "rank": 9,
          "name": "PID 008-811-920",
          "lat": 49.246997,
          "lng": -122.875145,
          "score": 4.5,
          "areaM2": 2305,
          "municipality": "Coquitlam",
          "notes": "Tied MCE rank 2 (final score 4.50). Parcel class: Subdivision, Local Government."
        },
        {
          "rank": 10,
          "name": "PID 025-792-334",
          "lat": 49.120719,
          "lng": -122.652335,
          "score": 4.32,
          "areaM2": 2969,
          "municipality": "Township of Langley",
          "notes": "Tied MCE rank 3 (final score 4.32). Parcel class: Building Strata, Private."
        }
      ],
      "method": {
        "ordered": true,
        "items": [
          "Collected the data and projected everything to NAD 1983 UTM Zone 10N (see the project data table).",
          "Selected land parcels larger than 2,000 m² as the eligible parcels.",
          "Excluded unusable land cover from the 2020 land cover layer: water, snow/ice, buildings, paved, other built, conifer/paved, deciduous/paved and shadow. Vegetated and open classes were kept for further assessment.",
          "Excluded slopes steeper than 10% (the ground rises more than 10 m over 100 m), calculated from the DEM.",
          "Excluded land designated Conservation and Recreation in the regional growth strategy.",
          "Merged the three constraint layers (land cover, slope, land use) and erased them from the eligible parcels. The remaining pieces were split into single polygons and only pieces of at least 2,000 m² were kept as candidate sites, then clipped to the Metro Vancouver municipalities.",
          "Grocery access: measured the distance from grocery stores and scored it in 500 m classes, from 1 (within 500 m) to 5 (beyond 2,000 m).",
          "Population density: joined census population to dissemination areas, calculated people per km², and scored it 1 to 5 using five equal-count quantile classes (1 lowest, 5 highest).",
          "Land cover suitability: scored modified and natural grass/herb 5, soil 4, shrub 3, deciduous and conifer 2, barren and non-photosynthetic vegetation 1.",
          "Combined the rasters with a weighted sum (grocery 25%, population 25%, land cover 33%) and took the mean value for each candidate site.",
          "Added land ownership at 17%: local government 5; Crown provincial 4; Crown agency, federal and untitled provincial 3; mixed ownership and unclassified 2; private and First Nations 1. Final score = mean site score + 0.17 × ownership score.",
          "Removed sites that touch the Agricultural Land Reserve, then selected the top 10 sites by final score."
        ]
      }
    },
    {
      "id": "mce2",
      "label": "MCE 2",
      "description": "Weighted on land value and climate - weights ommited for data privacy. Sites are 2,000 m² or larger and outside the Agricultural Land Reserve. 13,551 sites were scored.",
      "mapImage": "mce2.png",
      "sites": [
        {
          "rank": 1,
          "name": "Site 86724",
          "lat": 49.299613,
          "lng": -122.714204,
          "score": 90.6,
          "areaM2": 17666,
          "municipality": "Coquitlam",
          "notes": ""
        },
        {
          "rank": 2,
          "name": "Site 124692",
          "lat": 49.299412,
          "lng": -122.71534,
          "score": 90.3,
          "areaM2": 11323,
          "municipality": "Coquitlam",
          "notes": ""
        },
        {
          "rank": 3,
          "name": "Site 126277",
          "lat": 49.298233,
          "lng": -122.716381,
          "score": 90.1,
          "areaM2": 13645,
          "municipality": "Coquitlam",
          "notes": ""
        },
        {
          "rank": 4,
          "name": "Site 131374",
          "lat": 49.298686,
          "lng": -122.7157,
          "score": 89.8,
          "areaM2": 4035,
          "municipality": "Coquitlam",
          "notes": ""
        },
        {
          "rank": 5,
          "name": "Site 25416",
          "lat": 49.305289,
          "lng": -122.871893,
          "score": 89.6,
          "areaM2": 40279,
          "municipality": "Port Moody",
          "notes": ""
        },
        {
          "rank": 6,
          "name": "Site 93957",
          "lat": 49.297806,
          "lng": -122.770277,
          "score": 89.3,
          "areaM2": 3635,
          "municipality": "Coquitlam",
          "notes": ""
        },
        {
          "rank": 7,
          "name": "Site 64785",
          "lat": 49.297353,
          "lng": -122.771264,
          "score": 89.2,
          "areaM2": 6860,
          "municipality": "Coquitlam",
          "notes": ""
        },
        {
          "rank": 8,
          "name": "Site 29483",
          "lat": 49.307619,
          "lng": -122.871897,
          "score": 87.8,
          "areaM2": 71865,
          "municipality": "Anmore",
          "notes": ""
        },
        {
          "rank": 9,
          "name": "Site 122804",
          "lat": 49.295746,
          "lng": -122.716167,
          "score": 87.7,
          "areaM2": 4851,
          "municipality": "Coquitlam",
          "notes": ""
        },
        {
          "rank": 10,
          "name": "Site 129017",
          "lat": 49.26066,
          "lng": -122.741063,
          "score": 87.7,
          "areaM2": 25774,
          "municipality": "Port Coquitlam",
          "notes": ""
        }
      ],
      "method": {
        "ordered": false,
        "items": [
          "Sites in Metro Vancouver were ranked on climate and the value of the land. Of the sites first considered, those under 2,000 m² were removed, as were sites that include any part of the Agricultural Land Reserve.",
          "Climate is a weight of the score. Using 1991 to 2020 climate normals from ClimateBC, some of the value of the climate score is growing degree-days above 5 °C and some of the value is precipitation from May to September. Both values were taken from the climate grid cell containing the centre of each site.",
          "Using BC Assessment information, each parcel's assessed value was divided by its area to get a value per square metre, and lower values received higher affordability scores. end, 13,551 sites were scored.",
          "The weights are kept hidden in order to protect BC Assessment Data, please also note that the results and analysis and this website do not reflect the views of BCAssessment"
        ]
      }
    }
  ]
};
