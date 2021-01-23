import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Feedback } from '../..';

import { engine } from '../../../../../.storybook/StyletronEngine';

export default {
	title: 'Feedback',
};

storiesOf('Overlays/Feedback', module).add('Feedback autohide', () => (
	<StyletronProvider value={engine}>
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
	</StyletronProvider>
));
