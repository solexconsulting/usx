import states from './us-states.json' with { type: 'json' };
import countries from './world-countries.json' with { type: 'json' };

const regions = [
  {
    id: 'northwest',
    label: 'Northwest',
    value: 150,
    coordinates: [
      [-105, 42],
      [-100, 42],
      [-100, 46],
      [-105, 46],
      [-105, 42],
    ],
  },
  {
    id: 'northeast',
    label: 'Northeast',
    value: 211,
    coordinates: [
      [-100, 42],
      [-95, 42],
      [-95, 46],
      [-100, 46],
      [-100, 42],
    ],
  },
  {
    id: 'southwest',
    label: 'Southwest',
    value: 106,
    coordinates: [
      [-105, 38],
      [-100, 38],
      [-100, 42],
      [-105, 42],
      [-105, 38],
    ],
  },
  {
    id: 'southeast',
    label: 'Southeast',
    value: 188,
    coordinates: [
      [-100, 38],
      [-95, 38],
      [-95, 42],
      [-100, 42],
      [-100, 38],
    ],
  },
];

const map = {
  type: 'map',
  title: 'Applications across illustrative service regions',
  summary: 'Northeast registered the highest application volume.',
  valueLabel: 'Applications',
  projection: 'albers-usa',
  regions: regions.map(({ id, label, value, coordinates }) => ({
    id,
    label,
    value,
    geometry: { type: 'Polygon', coordinates: [coordinates] },
  })),
};

const points = [
  { id: 'office-north', label: 'North Office', coordinates: [-97, 44], value: 211 },
  { id: 'office-west', label: 'West Office', coordinates: [-103, 40], value: 106 },
  { id: 'office-south', label: 'South Office', coordinates: [-98, 39], value: 188 },
];

export const stateValues = Object.fromEntries(
  states.features.map(({ id }) => [
    id,
    id === '02' ? null : id === '11' ? 0 : 40 + ((Number(id) * 17) % 151),
  ])
);

export const countryValues = {
  '032': 44,
  '036': 72,
  '076': 87,
  124: 65,
  152: 22,
  250: 58,
  276: 61,
  356: 94,
  360: 47,
  392: 68,
  404: 37,
  484: 52,
  504: 12,
  554: 0,
  566: 73,
  710: 41,
  826: 64,
  840: 98,
};

export function mapRegions({ features }, values) {
  return features.map(({ id, properties, geometry }) => ({
    id: String(id),
    label: properties.name,
    geometry,
    value: values[id] ?? null,
  }));
}

export const mapExamples = {
  choropleth: map,
  proportionalSymbols: { ...map, variant: 'proportional' },
  pointMap: {
    ...map,
    variant: 'point',
    title: 'Service office locations',
    summary: 'Three offices are located within the service area.',
    points,
  },
  bubbleMap: {
    ...map,
    variant: 'bubble',
    title: 'Applications by service office',
    summary: 'North Office recorded the most applications.',
    points,
  },
  regionalComparison: { ...map, variant: 'regional' },
  usStates: {
    type: 'map',
    panZoom: true,
    variant: 'choropleth',
    projection: 'albers-usa',
    title: 'Example application counts by U.S. state',
    summary:
      'This map uses sample counts for the 50 states and the District of Columbia. Alaska has no reported count. The District of Columbia recorded zero.',
    valueLabel: 'Sample applications',
    regions: mapRegions(states, stateValues),
  },
  worldCountries: {
    type: 'map',
    panZoom: true,
    variant: 'choropleth',
    projection: 'equal-earth',
    title: 'Example survey responses by country',
    summary:
      'The illustrative survey has counts for 18 countries. New Zealand recorded zero responses. Other areas without supplied counts are marked as missing.',
    valueLabel: 'Sample survey responses',
    regions: mapRegions(countries, countryValues),
  },
};
