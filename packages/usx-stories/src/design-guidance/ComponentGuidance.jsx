import React, { useEffect, useState } from 'react';
import { componentLink, guidanceIndex, partsOf } from './guidanceIndex.js';

// Render the guidance immediately, then turn labels into links for indexed stories.
const labels = guidanceIndex({});
const Catalog = React.createContext(labels);
let catalog;

export function GuidanceLinks({ children }) {
  const [index, setIndex] = useState(labels);
  useEffect(() => {
    catalog ??= fetch('./index.json')
      .then((response) => response.json())
      .then(({ entries }) => guidanceIndex(entries))
      .catch(() => {
        catalog = undefined;
        return labels;
      });
    catalog.then(setIndex);
  }, []);
  return <Catalog.Provider value={index}>{children}</Catalog.Provider>;
}

const sources = import.meta.glob('../../../usx-components/src/*/guidance.json', {
  eager: true, import: 'default',
});
export const guidance = Object.fromEntries(
  Object.entries(sources).map(([path, entry]) => [path.split('/').at(-2), entry])
);

export function ComponentLink({ name, renderer }) {
  const { components } = React.useContext(Catalog);
  const { label, href } = componentLink(components, name, renderer);
  return href ? <a target="_top" href={href}>{label}</a> : <span>{label}</span>;
}

export function References({ items }) {
  if (!items?.length) return null;
  return (
    <p>
      <strong>Further reading</strong>{' '}
      {items.map(({ title, url }, i) => (
        <React.Fragment key={url}>
          {i > 0 && ' · '}
          <a href={url} target="_blank" rel="noopener noreferrer">{title}</a>
        </React.Fragment>
      ))}
    </p>
  );
}

function Advice({ title, items, heading: Heading }) {
  if (!items) return null;
  return (
    <>
      <Heading>{title}</Heading>
      <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
    </>
  );
}

export function ComponentGuidance({ name, renderer, part = false }) {
  const { components: index, guides } = React.useContext(Catalog);
  const entry = guidance[name];
  if (!entry || !index[name]) return null;
  const chooser = 'design-guidance--choosing-components';
  const research = `documentation-research-${name}--case-study`;
  const Heading = part ? 'h4' : 'h3';
  const parts = part ? [] : partsOf(index, name, renderer);
  const related = new Set([...(entry.related ?? []), ...index[name].parents]);
  for (const [key, value] of Object.entries(index)) {
    if (value.parents.includes(name) && value.docs[renderer]) related.add(key);
  }
  for (const { component } of entry.alternatives) related.delete(component);
  return (
    <section data-guidance={name} className="bg-base-darkest padding-2">
      {!part && <h2 id="design-guidance">Design guidance</h2>}
      <p>{entry.overview}</p>
      <Advice heading={Heading} title="When to use" items={entry.whenToUse} />
      <Heading>When to consider something else</Heading>
      <ul>
        {entry.alternatives.map(({ component, when }) => (
          <li key={component}><ComponentLink name={component} renderer={renderer} /> — {when}</li>
        ))}
      </ul>
      <div className="usx-guidance-advice">
        <div><Advice heading={Heading} title="Do" items={entry.do} /></div>
        <div><Advice heading={Heading} title="Don’t" items={entry.dont} /></div>
      </div>
      <Advice heading={Heading} title="Content" items={entry.content} />
      <Advice heading={Heading} title="Accessibility" items={entry.accessibility} />
      <Advice heading={Heading} title="Responsive behavior" items={entry.responsive} />
      {related.size > 0 && (
        <p>
          <strong>Related components</strong>{' '}
          {[...related].map((key, i) => (
            <React.Fragment key={key}>
              {i > 0 && ' · '}<ComponentLink name={key} renderer={renderer} />
            </React.Fragment>
          ))}
        </p>
      )}
      <References items={entry.references} />
      {parts.length > 0 && <h3>Guidance for individual parts</h3>}
      {parts.map((key) => (
        <details key={key}>
          <summary>{index[key].label}</summary>
          <ComponentGuidance name={key} renderer={renderer} part />
        </details>
      ))}
      {!part && (guides.has(chooser) || guides.has(research)) && (
        <p>
          {guides.has(chooser) && <a target="_top" href={`./?path=/story/${chooser}`}>Compare components by task</a>}
          {guides.has(chooser) && guides.has(research) && ' · '}
          {guides.has(research) && (
            <a target="_top" href={`./?path=/story/${research}`}>Read the {index[name].label} case study</a>
          )}
        </p>
      )}
    </section>
  );
}
