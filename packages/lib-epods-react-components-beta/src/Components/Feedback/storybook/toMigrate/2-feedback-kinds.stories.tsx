import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Feedback } from '../..';

import { engine } from './1-feedback-base.stories';

export default {
	title: 'Feedback',
};

storiesOf('Overlays/Feedback', module).add('Feedback kinds', () => (
	<StyletronProvider value={engine}>
		{/* {renderFeedbacks} */}
		<Feedback
			text={
				'Max text length: 150 characters (includes title, message and link text). If text length is more than 150 characters, we will show it with ellipsis. Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
			}
			kind="info"
			link={{ text: `Action`, url: 'https://en.wikipedia.org/wiki/Hyperlink' }}
		/>
		<br />
		<Feedback
			text={'Here is a clear explanation of the message'}
			kind="positive"
			link={{ text: `Undo`, url: 'https://en.wikipedia.org/wiki/Hyperlink' }}
		/>
		<br />
		<Feedback
			text={'Here is a clear explanation of the message'}
			kind="warning"
			link={{ text: `Report`, url: 'https://en.wikipedia.org/wiki/Hyperlink' }}
		/>
		<br />
		<Feedback
			text={'Here is a clear explanation of the message'}
			kind="negative"
			link={{ text: `Try again`, url: 'https://en.wikipedia.org/wiki/Hyperlink' }}
		/>
	</StyletronProvider>
));
