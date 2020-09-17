import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Feedback as EpoFeedback } from '../../..';

import { engine } from './1-feedback-base.stories';

export default {
	title: 'Feedback',
};

storiesOf('Overlays/Feedback/Examples', module).add('Feedback kinds', () => (
	<StyletronProvider value={engine}>
		{/* {renderFeedbacks} */}
		<EpoFeedback text={'Feedback Info'} kind="info" link={undefined} />
		<br />
		<EpoFeedback text={'Feedback Error'} kind="negative" link={undefined} />
		<br />
		<EpoFeedback text={'Feedback Warning'} kind="warning" link={undefined} />
		<br />
		<EpoFeedback text={'Feedback Success'} kind="positive" link={undefined} />
	</StyletronProvider>
));
