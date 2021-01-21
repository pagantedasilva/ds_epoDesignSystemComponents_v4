import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Feedback } from '../..';
import { DocFeedback } from '../../doc';
import { engine } from '../../../../../.storybook/StyletronEngine';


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
	.add('Feedback Warning', () => (
		<StyletronProvider value={engine}>
			<Feedback
				text={'Here is a clear explanation of the message'}
				kind="warning"
				link={{ text: `Undo`, url: 'https://en.wikipedia.org/wiki/Hyperlink' }}
			/>
		</StyletronProvider>
	));
