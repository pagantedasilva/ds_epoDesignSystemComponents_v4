import React from 'react';
import { storiesOf } from '@storybook/react';

import { Feedback } from '../..';
import { DocFeedback } from '../../doc';


export default {
	title: 'toMigrate/Feedback',
};

storiesOf('ToMigrate/Overlays/Feedback', module)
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
	.add('Feedback Success', () => (
		<>
			<Feedback
				text={'Here is a clear explanation of the message'}
				kind="positive"
				link={{ text: `Undo`, url: 'https://en.wikipedia.org/wiki/Hyperlink' }}
			/>
		</>
	));
