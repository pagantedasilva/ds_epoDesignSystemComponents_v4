import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Feedback as EpoFeedback } from '../../../../src';

import { engine } from '../../0-Welcome.stories';

export default {
	title: 'Feedback',
};

storiesOf('Feedback', module).add('Feedback Base', () => (
	<StyletronProvider value={engine}>
		{/* {renderFeedbacks} */}
		<EpoFeedback text={'Feedback'} kind="info" link={undefined} duration={10000} />
	</StyletronProvider>
));
