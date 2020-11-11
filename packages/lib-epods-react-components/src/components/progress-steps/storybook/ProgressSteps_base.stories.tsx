import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { ProgressSteps, NumberedSteps } from './StepsExample';
import { Client as Styletron } from 'styletron-engine-atomic';
import { DocProgressSteps, DocStep } from '../doc';
export const engine = new Styletron({ prefix: 'epo-psteps-' });

export default {
	title: 'ProgressSteps',
};

storiesOf('Navigation/ProgressSteps', module)
	.add('Progress steps', () => (
		<StyletronProvider value={engine}>
			<ProgressSteps />
		</StyletronProvider>
	));

storiesOf('Navigation/ProgressSteps', module).add('Numbered steps', () => (
	<StyletronProvider value={engine}>
		<NumberedSteps />
	</StyletronProvider>
));
