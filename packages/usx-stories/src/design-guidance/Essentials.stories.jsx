import React from 'react';
import Prose from '../../../usx-components/src/prose/Prose';
import topics from '../../../usx-components/design-guidance.json';
import { ComponentLink, GuidanceLinks, References, guidance } from './ComponentGuidance';

export default { id: 'design-guidance', title: 'Design guidance/Essentials' };

export const Overview = {
  render: () => (
    <Prose as="article">
      <h1>Design guidance</h1>
      <p>
        USX components supply building blocks for an interface. These guides help you decide
        what to show, how to arrange it and how people will interact with it. Use them when
        sketching a page, choosing between components or reviewing a working design.
      </p>
      <h2>Choose a starting point</h2>
      <ul>
        <li><a target="_top" href="./?path=/story/design-guidance--principles">Design principles</a> help you weigh priorities such as visibility, consistency and user control.</li>
        <li><a target="_top" href="./?path=/story/design-guidance--choosing-components">Choosing components</a> compares options for the same task and links to working examples.</li>
        <li><a target="_top" href="./?path=/story/documentation-page-anatomy--page-anatomy">Page anatomy</a> shows how the site shell, layout, page and sections fit together.</li>
      </ul>
      <h2>Review the experience</h2>
      <ul>
        {Object.entries(topics).filter(([key]) => !['principles', 'comparisons'].includes(key)).map(([key, topic]) => (
          <li key={key}><a target="_top" href={`./?path=/story/design-guidance--${key}`}>{topic.title}</a> — {topic.intro}</li>
        ))}
      </ul>
      <h2>Read a component’s guidance</h2>
      <p>
        Open Docs under a component for use cases, alternatives and practical checks.
        Look under the parent for parts without a Docs page. These are USX design recommendations.
        Follow the linked sources for original guidance and the
        {' '}<a target="_top" href="./?path=/story/documentation-research--index">research index</a> for design decisions.
      </p>
    </Prose>
  ),
};

export const ChoosingComponents = {
  name: 'Choosing components',
  decorators: [(Story) => <GuidanceLinks><Story /></GuidanceLinks>],
  render: (_, { globals }) => (
    <Prose as="article">
      <h1>Choosing components</h1>
      <p>
        Start with what people want to accomplish. Identify what they need to see at the same
        time, how many choices they have and whether a change takes effect immediately.
        Use the tables to narrow the options, then follow a component link for examples and tradeoffs.
      </p>
      <p>
        For example, a short list of choices may fit both radio buttons and a select menu.
        Radio buttons keep every option visible for comparison. A select saves space when
        people already know which option they want. Try both with real labels at a narrow width.
      </p>
      {Object.entries(topics.comparisons).map(([task, names]) => (
        <table key={task} className="usa-table usx-table usa-table--borderless usa-table--stacked width-full">
          <caption>{task}</caption>
          <thead><tr><th scope="col">Component</th><th scope="col">When to use</th></tr></thead>
          <tbody>
            {names.map((name) => (
              <tr key={name}>
                <th scope="row">
                  <ComponentLink name={name} renderer={globals.technology === 'django' ? 'Django' : 'React'} />
                </th>
                <td data-label="When to use">{guidance[name].whenToUse.join(' ')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ))}
    </Prose>
  ),
};

function topic({ title, intro, sections, references }) {
  return {
    name: title,
    render: () => (
      <Prose as="article">
        <h1>{title}</h1>
        <p>{intro}</p>
        {Object.entries(sections).map(([heading, body]) => (
          <section key={heading}>
            <h2>{heading}</h2>
            <p className="measure-4">{body}</p>
          </section>
        ))}
        <References items={references} />
      </Prose>
    ),
  };
}

export const Principles = topic(topics.principles);
export const Content = topic(topics.content);
export const Accessibility = topic(topics.accessibility);
export const Responsive = topic(topics.responsive);
export const Interaction = topic(topics.interaction);
export const Forms = topic(topics.forms);
export const Feedback = topic(topics.feedback);
export const Data = topic(topics.data);
export const Navigation = topic(topics.navigation);
