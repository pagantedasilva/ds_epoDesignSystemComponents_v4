import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Feedback as EpoFeedback } from '../../..';

import { engine } from './1-feedback-base.stories';

export default {
	title: 'Feedback',
};

storiesOf('Overlays/Feedback/Examples', module).add('Feedback with link', () => (
	<StyletronProvider value={engine}>
		{/* {renderFeedbacks} */}
		<EpoFeedback
			text={'Feedback'}
			kind="info"
			link={{ text: `This is a link`, url: 'https://en.wikipedia.org/wiki/Hyperlink' }}
			duration={10000}
		/>
	</StyletronProvider>
));
