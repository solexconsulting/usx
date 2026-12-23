import React from 'react';
import Alert from '../../alert/Alert.tsx';
import config from '../config.json';
import { buildArgTypes, createDjangoStory } from '../../../../usx-stories/src/utils/storyHelpers.jsx';
import { storyDefs } from './ErrorPage.React.stories.jsx';

export default {
  id: 'django-usx-errorpage', title: 'Components/Layout & Page Structure/ErrorPage',
  tags: ['USX', 'autodocs'],
  argTypes: buildArgTypes(config.props || {}),
};

const createStory = createDjangoStory({ componentName: 'error-page' });

export const Default = createStory(storyDefs.Default);
export const PermissionDenied = createStory(storyDefs.PermissionDenied);
export const SessionExpired = createStory(storyDefs.SessionExpired);
export const UnexpectedError = createStory(storyDefs.UnexpectedError);
export const ServiceUnavailable = createStory(storyDefs.ServiceUnavailable);
export const TooManyRequests = createStory(storyDefs.TooManyRequests);
export const ClientPageFallback = createStory(storyDefs.ClientPageFallback);
export const CustomRecoveryContent = createStory(storyDefs.CustomRecoveryContent);

/**
 * Technical details remain in the page source while collapsed. The host must authorize the viewer
 * and redact credentials, personal information, and request data before providing this object.
 */
export const TechnicalDetails = createStory(storyDefs.TechnicalDetails);
export const Minimal = createStory(storyDefs.Minimal);

/**
 * WARNING: "Cats" is an optional feature that displays a cat image corresponding to the
 * HTTP error code. This is just for fun and is not recommended.
 */
export const Cats = {
  ...createStory(storyDefs.Cats),
  render: (args) => (
    <>
      <Alert
        variant="warning"
        heading="Just for fun!"
      >
        {`
          "Cats" is an optional feature that displays a cat image corresponding to the
          HTTP error code. This is just for fun and is not recommended.
        `}
      </Alert>
      {createStory(storyDefs.Cats).render(args)}
    </>
  ),
};
