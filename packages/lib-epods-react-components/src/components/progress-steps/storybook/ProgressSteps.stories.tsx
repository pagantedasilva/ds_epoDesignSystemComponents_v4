import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { ProgressSteps, NumberedSteps } from './StepsExample';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-psteps-' });

export default {
	title: 'ProgressSteps',
};

storiesOf('ProgressSteps', module).add('Progress Steps', () => (
	<StyletronProvider value={engine}>
		<ProgressSteps />
	</StyletronProvider>
));

storiesOf('ProgressSteps', module).add('Numbered Progress Steps', () => (
	<StyletronProvider value={engine}>
		<NumberedSteps />
	</StyletronProvider>
));
