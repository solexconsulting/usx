import React from 'react';
import config from '../config.json';
import { buildArgTypes, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './SiteAlert.React.stories.jsx';

const generatedArgTypes = buildArgTypes(config.props || {});

export default {
  id: 'django-uswds-sitealert', title: 'Components/Feedback & Status/SiteAlert',
  tags: ['USWDS', 'autodocs'],
  argTypes: generatedArgTypes,
  excludeStories: [],
};

const replaceOnDismiss = (storyDef) => {
    return {
      ...storyDef,
      onDismiss: "this.closest('.usa-site-alert').remove();"
    }
}

const createStory = createDjangoStory({ componentName: 'site-alert' });

export const Default = createStory(storyDefs.Default);
const scrollHint = '<p class="padding-2" style="margin-top: 20rem">Scroll this container to see the alert stick.</p>';
const createStickyStory = createDjangoStory({
  componentName: 'site-alert',
  wrapper: (payload, _args, { mode }) => {
    const content = `${payload}${scrollHint}`;
    if (mode === 'source') return `<div class="border" style="height: 14rem; overflow-y: auto">${content}</div>`;
    return <div className="border" style={{ height: '14rem', overflowY: 'auto' }} dangerouslySetInnerHTML={{ __html: content }} />;
  },
});
export const Sticky = createStickyStory(storyDefs.Sticky);
Sticky.tags = ['USX'];
export const StandardEmergency = createStory(storyDefs.StandardEmergency);
export const NoHeader = createStory(storyDefs.NoHeader);
export const List = createStory(storyDefs.List);
export const Slim = createStory(storyDefs.Slim);
export const NoIcon = createStory(storyDefs.NoIcon);
export const Maintenance = createStory(storyDefs.Maintenance);
Maintenance.tags = ['USX'];
export const MaintenanceWarning = createStory(storyDefs.MaintenanceWarning);
MaintenanceWarning.tags = ['USX'];
export const DismissibleInfo = createStory(replaceOnDismiss(storyDefs.DismissibleInfo));
export const DismissibleEmergency = createStory(replaceOnDismiss(storyDefs.DismissibleEmergency));
export const DismissibleNoHeader = createStory(replaceOnDismiss(storyDefs.DismissibleNoHeader));
export const DismissibleList = createStory(replaceOnDismiss(storyDefs.DismissibleList));
export const DismissibleSlim = createStory(replaceOnDismiss(storyDefs.DismissibleSlim));
export const DismissibleNoIcon = createStory(replaceOnDismiss(storyDefs.DismissibleNoIcon));
export const DismissibleMaintenance = createStory(replaceOnDismiss(storyDefs.DismissibleMaintenance));
DismissibleMaintenance.tags = ['USX'];
export const DismissibleMaintenanceWarning = createStory(replaceOnDismiss(storyDefs.DismissibleMaintenanceWarning));
DismissibleMaintenanceWarning.tags = ['USX'];
