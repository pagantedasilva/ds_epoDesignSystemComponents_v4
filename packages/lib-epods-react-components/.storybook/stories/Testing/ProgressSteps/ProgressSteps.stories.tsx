import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { ProgressSteps, NumberedSteps } from '../../Examples/StepsExample';
import { engine } from '../../0-Welcome.stories';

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
