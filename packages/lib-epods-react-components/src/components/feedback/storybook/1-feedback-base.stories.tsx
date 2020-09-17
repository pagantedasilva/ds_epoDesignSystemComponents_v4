import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Feedback as EpoFeedback } from '../../..';
import { Client as Styletron } from 'styletron-engine-atomic';
import { DocFeedback } from '../doc';
export const engine = new Styletron({ prefix: 'epo-feedback-' });

export default {
	title: 'Feedback',
};

storiesOf('Overlays/Feedback', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocFeedback],
			inline: true,
			source: false,
			text: `
		export const Demo = () => {
			return (				
				<Feedback 
					text={'Feedback content'} 
					kind="info"  />
			);
		};`,
		},
	})
	.add('Feedback info', () => (
		<StyletronProvider value={engine}>
			<EpoFeedback text={'Feedback content'} kind="info" />
		</StyletronProvider>
	));
