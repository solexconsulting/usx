import React from 'react';
import {
  Controls, Description, DocsPage, Primary, Stories, Subtitle, Title, useOf,
} from '@storybook/addon-docs/blocks';
import { componentStory } from '../../../packages/usx-stories/src/design-guidance/guidanceIndex';
import { ComponentGuidance, GuidanceLinks, guidance } from '../../../packages/usx-stories/src/design-guidance/ComponentGuidance';
import './guidance.css';

export default function ComponentDocs() {
  const { csfFile } = useOf('meta');
  const component = componentStory(csfFile.meta.parameters.fileName);
  if (!component || !guidance[component.name]) return <DocsPage />;

  const single = Object.keys(csfFile.stories).length === 1;
  return (
    <>
      <Title />
      <Subtitle />
      <Description of="meta" />
      {single && <Description of="story" />}
      <Primary />
      <GuidanceLinks>
        <ComponentGuidance {...component} />
      </GuidanceLinks>
      <Controls />
      {!single && <Stories />}
    </>
  );
}
