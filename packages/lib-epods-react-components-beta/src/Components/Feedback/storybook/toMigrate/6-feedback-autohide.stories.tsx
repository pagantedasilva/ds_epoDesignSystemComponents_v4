import React from 'react';
import { storiesOf } from '@storybook/react';

import { Feedback } from '../..';



export default {
	title: 'toMigrate/Feedback',
};

storiesOf('ToMigrate/Overlays/Feedback', module).add('Feedback autohide', () => (
	<>
		<Feedback text={'Here is a clear explanation of the message props: autohide'} kind="info" autohide />
		<br />
		<Feedback text={'Here is a clear explanation of the message props: autohide'} kind="negative" autohide />
		<br />
		<Feedback
			text={'Here is a clear explanation of the message props: autohide duration= 10000'}
			kind="warning"
			autohide
			autoHideDuration={10000}
		/>
		<br />
		<Feedback
			text={'Here is a clear explanation of the message props: autohide duration= 20000'}
			kind="positive"
			autohide
			autoHideDuration={20000}
		/>
	</>
));
