# Tsinghua campus map data

© OpenStreetMap contributors. This adapted database is available under the
[Open Database License (ODbL) 1.0](https://opendatacommons.org/licenses/odbl/1-0/).
Attribution and licensing: https://www.openstreetmap.org/copyright

Source: https://www.openstreetmap.org/api/0.6/map?bbox=116.315,39.993,116.334,40.014
Retrieved: 2026-12-15. Coordinates: WGS84 longitude, latitude.

`tsinghua-campus.geojson` retains selected roads, buildings, green areas and water
features from that extract. Properties retain OSM object references and names.
Building outer rings are simplified for display; this is not a routable database.

Landmarks used by the page:

- Northeast Gate: OSM node 937450951.
- South Gate: OSM node 529544520; entrance availability supplied by the host.
- Chen Ming Swimming Pool: OSM way 79699801 (building landmark, not a parking lot).
- Schwarzman College: OSM relation 15774593 (building landmark, not an entrance).

The static interface follows the map interaction pattern of
https://github.com/chriscerie/campus-maps, with MapLibre replacing Mapbox.
Original Campus Maps license is retained in `../map-libs/campus-maps-LICENSE.txt`.
