import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Feedback } from '../..';

import { engine } from './1-feedback-base.stories';

export default {
	title: 'Feedback',
};

storiesOf('Overlays/Feedback', module).add('Feedback autohide', () => (
	<StyletronProvider value={engine}>
		{/* {renderFeedbacks} */}
		<Feedback text={'Here is a clear explanation of the message props: autohide'} kind="info" link={undefined} autohide />
		<br />
		<Feedback text={'Here is a clear explanation of the message props: autohide'} kind="negative" link={undefined} autohide />
		<br />
		<Feedback
			text={'Here is a clear explanation of the message props: autohide duration= 10000'}
			kind="warning"
			link={undefined}
			autohide
			duration={10000}
		/>
		<br />
		<Feedback
			text={'Here is a clear explanation of the message props: autohide duration= 20000'}
			kind="positive"
			link={undefined}
			autohide
			duration={20000}
		/>
	</StyletronProvider>
));
