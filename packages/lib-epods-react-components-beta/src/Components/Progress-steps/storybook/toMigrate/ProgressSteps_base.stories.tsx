import React from 'react';
import { storiesOf } from '@storybook/react';

import { ProgressSteps, NumberedSteps } from './StepsExample';


export default {
	title: 'ProgressSteps',
};

storiesOf('Navigation/ProgressSteps', module).add('Progress steps', () => (
	<>
		<ProgressSteps />
	</>
));

storiesOf('Navigation/ProgressSteps', module).add('Numbered steps', () => (
	<>
		<NumberedSteps />
	</>
));
