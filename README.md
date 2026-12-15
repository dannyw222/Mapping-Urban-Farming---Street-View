# Farm siting site viewer (ArcGIS maps + street-level views)

Open `index.html` through a local server (`python -m http.server 8000`, then http://localhost:8000). Opening the file by double-click can block some features.
In order to view the project I suggest going through the GitHub page - https://dannyw222.github.io/Mapping-Urban-Farming---Street-View/

## Free by default
With no keys the page uses free OpenStreetMap maps (bundled Leaflet in `lib/`) and the free street-level options below. Nothing here needs billing. Only if you paste a Google key into `config.js` does it switch to Google Maps and the Google Street View API.

## How street-level views work
For each site the page tries these in order and shows which one worked (buttons above the viewer let you force one):
1. **Google (API)**: needs a Google Maps API key with billing (`GOOGLE_MAPS_API_KEY` in `config.js`). Also turns on the interactive Google maps.
2. **Mapillary**: free, no credit card. Get a token at https://www.mapillary.com/dashboard/developers (register an application, copy the Client Token) and put it in `MAPILLARY_TOKEN`.
3. **Google (embed)**: no key at all. Uses Google's keyless embed address built from the site's coordinates. Unofficial, so it may stop working. For a reliable version, open the site in Google Maps Street View, Share > Embed a map, copy the `src="..."` address, and paste it as `embedUrl: "..."` on that site in `data.js`.

With no keys at all you get the ArcGIS maps plus Google (embed) for each site, and "Open in Google Maps" always works.

## Files
- `data.js` the 20 sites (lat/lng already converted from UTM 10N). Optional per-site fields: `heading`, `pitch`, `radius` (metres), `embedUrl`.
- `config.js` keys and provider order
- `png` files alongside `data.js` can be altered in order to fit other maps that are made
