import React from 'react';
import { storiesOf } from '@storybook/react';

import { Feedback } from '../..';



export default {
	title: 'toMigrate/Feedback',
};

storiesOf('ToMigrate/Overlays/Feedback', module).add('Feedback Default', () => (
	<>
		<Feedback
			text={'Here is a clear explanation of the message'}
			kind="info"
		/>
	</>
));
