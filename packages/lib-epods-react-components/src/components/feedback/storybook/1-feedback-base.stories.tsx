import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Feedback as EpoFeedback } from '../../..';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-feedback-' });

export default {
	title: 'Feedback',
};

storiesOf('Feedback', module).add('Feedback Base', () => (
	<StyletronProvider value={engine}>
		{/* {renderFeedbacks} */}
		<EpoFeedback text={'Feedback'} kind="info" link={undefined} duration={10000} />
	</StyletronProvider>
));
