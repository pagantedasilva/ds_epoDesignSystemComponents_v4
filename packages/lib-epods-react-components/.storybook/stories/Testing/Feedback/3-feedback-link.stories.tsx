import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Feedback as EpoFeedback } from '../../../../src';

import { engine } from '../../0-Welcome.stories';

export default {
	title: 'Feedback',
};

storiesOf('Feedback', module).add('Feedback with Link', () => (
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
