import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Feedback as EpoFeedback } from '../../..';

import { engine } from './1-feedback-base.stories';

export default {
	title: 'Feedback',
};

storiesOf('Overlays/Feedback/Examples', module).add('Feedback spacing', () => (
	<StyletronProvider value={engine}>
		{/* {renderFeedbacks} */}
		<EpoFeedback text={'props: autohide'} kind="info" link={undefined} autohide spacing="space-inset-l" />
		<br />
		<EpoFeedback text={'props: autohide'} kind="negative" link={undefined} autohide />
		<br />
		<EpoFeedback
			text={'props: autohide duration= 10000'}
			kind="warning"
			link={undefined}
			autohide
			duration={10000}
		/>
		<br />
		<EpoFeedback
			text={'props: autohide duration= 20000'}
			kind="positive"
			link={undefined}
			autohide
			duration={20000}
		/>
	</StyletronProvider>
));
