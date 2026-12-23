import { chartStory } from '../chartStory';
import { countryValues, mapExamples, stateValues } from './examples.js';

export default { id: 'visualizations-catalog-maps', title: 'Charts/Maps', tags: ['autodocs'] };

export const FourRegions = chartStory(
  mapExamples.choropleth,
  'Shade four illustrative regions by a single measurement.'
);
export const OfficeLocations = chartStory(
  mapExamples.pointMap,
  'Place identical markers using longitude and latitude, with the service regions as context.'
);
export const SizedRegionalSymbols = chartStory(
  mapExamples.proportionalSymbols,
  'Compare counts using circles sized by value and centered within their regions.'
);
export const BubbleMap = chartStory(
  mapExamples.bubbleMap,
  'Show counts at supplied office coordinates with area-proportional markers.'
);
export const MapAndRegionalBars = chartStory(
  mapExamples.regionalComparison,
  'Pair a shaded map with a bar comparison. The explorer highlights the same region in both views.'
);

function boundaryStory(options, values, filename, description) {
  const { regions, ...settings } = options;
  return chartStory(options, description, {
    imports: [`import boundaries from './${filename}' with { type: 'json' };`],
    setup: [
      'const values = ' + JSON.stringify(values, null, 2) + ';',
      'const regions = boundaries.features.map(({ id, properties, geometry }) => ({',
      '  id: String(id),',
      '  label: properties.name,',
      '  geometry,',
      '  value: values[id] ?? null,',
      '}));',
      '',
      'const settings = ' + JSON.stringify(settings, null, 2) + ';',
      'const options = { ...settings, regions };',
    ].join('\n'),
  });
}

const statesUrl = new URL('./us-states.json', import.meta.url).href;
const countriesUrl = new URL('./world-countries.json', import.meta.url).href;

export const USStates = {
  ...boundaryStory(
    mapExamples.usStates,
    stateValues,
    'us-states.json',
    'Join sample counts to 50 state boundaries and the District of Columbia by Census FIPS code. Albers USA places Alaska and Hawaii in insets. Use Map navigation to zoom in and pan to smaller states. Click a state or choose it in the Region dropdown to select it. ' +
      `[Download the U.S. states GeoJSON](${statesUrl}) derived from [U.S. Census Bureau boundaries](https://github.com/topojson/us-atlas/tree/v3.0.1).`
  ),
  name: 'U.S. States',
};

export const WorldCountries = boundaryStory(
  mapExamples.worldCountries,
  countryValues,
  'world-countries.json',
  'Join sample counts to a small-scale world basemap by country or area identifier. Equal Earth preserves relative areas. Use Map navigation or pinch to zoom, then pan to inspect borders. The local file covers 177 mapped features at 1:110 million scale. ' +
    `[Download the world countries GeoJSON](${countriesUrl}) derived from [Natural Earth boundaries](https://github.com/topojson/world-atlas/tree/v2.0.2).`
);
