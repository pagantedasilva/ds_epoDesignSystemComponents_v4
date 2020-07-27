import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Feedback as EpoFeedback } from '../../..';

import { engine } from './1-feedback-base.stories';

export default {
	title: 'Feedback',
};

storiesOf('Feedback', module).add('Feedback Kinds', () => (
	<StyletronProvider value={engine}>
		{/* {renderFeedbacks} */}
		<EpoFeedback text={'Feedback Info'} kind="info" link={undefined} duration={10000} />
		<br />
		<EpoFeedback text={'Feedback Error'} kind="error" link={undefined} duration={10000} />
		<br />
		<EpoFeedback text={'Feedback Warning'} kind="warning" link={undefined} duration={10000} />
		<br />
		<EpoFeedback text={'Feedback Success'} kind="success" link={undefined} duration={10000} />
	</StyletronProvider>
));
