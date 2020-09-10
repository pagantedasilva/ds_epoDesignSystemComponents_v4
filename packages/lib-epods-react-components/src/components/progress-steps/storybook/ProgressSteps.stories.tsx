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

<<<<<<< HEAD
storiesOf('Navigation/ProgressSteps', module)
.addParameters({
	info: {
		disable: false,
		propTables: [DocProgressSteps,DocStep],
		inline: true,
		source: false,
		text: `
=======
storiesOf('ProgressSteps', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocProgressSteps, DocStep],
			inline: true,
			source: false,
			text: `
>>>>>>> 6d726e43b1a4a6827fc84f1189a1c71ab5c62da5
		export const ProgressSteps = () => {
			// Progress Steps
			const [currentB, setCurrentB] = React.useState(0);
		
			return (
				<EpoProgressSteps current={currentB} >
					<EpoStep title="Verify Address">
						<p>Address on file: 1455 Market Street</p>
						<EpoButton
							theme="large secondary"
							onClick={() => setCurrentB(1)}
							allowed={boolean('allowed 1 - Next', true)}
							displayMode={number('mode 1 - Next', 0)}
						>
							Next
						</EpoButton>
					</EpoStep>
					<EpoStep title="Verify Payment">
						<p>Payment verified</p>
						<EpoButton
							theme="large secondary"
							onClick={() => setCurrentB(0)}
							allowed={boolean('allowed 2 - Payment verified', true)}
							displayMode={number('mode 2 - Payment verified', 0)}
						>
							Previous
						</EpoButton>
						<EpoButton
							theme="large secondary"
							onClick={() => setCurrentB(2)}
							allowed={boolean('allowed 2 - Previous', true)}
							displayMode={number('mode 2 - Previous', 0)}
						>
							Next
						</EpoButton>
					</EpoStep>
					<EpoStep title="Finish Payment">
						<p>Payment verified</p>
						<EpoButton theme="large secondary" onClick={() => setCurrentB(1)}>
							Previous
						</EpoButton>
						<EpoButton theme="normal tertiary" onClick={() => setCurrentB(0)}>
							Finish
						</EpoButton>
					</EpoStep>
				</EpoProgressSteps>
			);
		};`,
		},
	})
	.add('Progress Steps', () => (
		<StyletronProvider value={engine}>
			<ProgressSteps />
		</StyletronProvider>
	));

storiesOf('Navigation/ProgressSteps', module).add('Numbered Progress Steps', () => (
	<StyletronProvider value={engine}>
		<NumberedSteps />
	</StyletronProvider>
));
