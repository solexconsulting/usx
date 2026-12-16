# Map example data

Both GeoJSON files ship with Storybook. The map stories pair real boundaries
with synthetic counts to demonstrate joining data by geographic identifier.

- `us-states.json` uses `us-atlas@3.0.1` and its unprojected `states-10m.json`,
  derived from the U.S. Census Bureau’s cartographic boundary files. It keeps
  the 50 states and the District of Columbia, with two-digit Census FIPS IDs.
  [US Atlas source](https://github.com/topojson/us-atlas/tree/v3.0.1) ·
  [Census cartographic boundaries](https://www.census.gov/geographies/mapping-files/time-series/geo/cartographic-boundary.html)
- `world-countries.json` uses `world-atlas@2.0.2` and its `countries-110m.json`,
  which contains 177 mapped countries and areas at 1:110 million scale.
  It keeps the source’s three-digit country identifiers and uses the source
  name as the identifier where no code is provided. [World Atlas source](https://github.com/topojson/world-atlas/tree/v2.0.2) ·
  [Natural Earth public-domain terms](https://www.naturalearthdata.com/about/terms-of-use/)

The files were converted with `topojson-client@3.1.0` using
`feature(topology, topology.objects.states)` and
`feature(topology, topology.objects.countries)`. Features retain the source
names and geometries, sort alphabetically by name, and store coordinates to
five decimal places. The example values and joins live in `examples.js`.
