import React from 'react';
import { storiesOf } from '@storybook/react';

import { Feedback } from '../..';



export default {
	title: 'toMigrate/Feedback',
};

storiesOf('ToMigrate/Overlays/Feedback', module).add('Feedback Resize', () => (
	<>
		<Feedback
			text={
				'Max text length: 150 characters (includes title, message and link text). If text length is more than 150 characters, we will show it with ellipsis. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Max text length: 150 characters (includes title, message and link text). If text length is more than 150 characters, we will show it with ellipsis. Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
			}
			kind="info"
			link={{ text: `Action Link`, url: 'https://en.wikipedia.org/wiki/Hyperlink' }}
		/>
	</>
));
