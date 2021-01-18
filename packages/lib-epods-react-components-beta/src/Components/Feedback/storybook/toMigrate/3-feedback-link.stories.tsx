import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Feedback } from '../..';

import { engine } from './1-feedback-base.stories';

export default {
	title: 'Feedback',
};

storiesOf('Overlays/Feedback', module).add('Feedback with link', () => (
	<StyletronProvider value={engine}>
		{/* {renderFeedbacks} */}
		<Feedback
			text={'Here is a clear explanation of the message'}
			kind="info"
			link={{ text: `This is a link`, url: 'https://en.wikipedia.org/wiki/Hyperlink' }}
			duration={10000}
		/>
	</StyletronProvider>
));
