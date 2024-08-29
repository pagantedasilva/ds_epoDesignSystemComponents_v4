import React from 'react';
import { storiesOf } from '@storybook/react';

import { ProgressSteps, NumberedSteps } from './StepsExample';

export default {
  title: 'toMigrate/ProgressSteps',
};

storiesOf('Legacy/Navigation/ProgressSteps', module).add('Progress steps', () => (
  <>
    <ProgressSteps />
  </>
));

storiesOf('Legacy/Navigation/ProgressSteps', module).add('Numbered steps', () => (
  <>
    <NumberedSteps />
  </>
));
