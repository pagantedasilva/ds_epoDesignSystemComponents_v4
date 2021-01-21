import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Feedback } from '../..';

import { engine } from '../../../../../.storybook/StyletronEngine';

export default {
	title: 'Feedback',
};

storiesOf('Overlays/Feedback', module).add('Feedback Default', () => (
	<StyletronProvider value={engine}>
		<Feedback
			text={'Here is a clear explanation of the message'}
			kind="info"
		/>
	</StyletronProvider>
));
