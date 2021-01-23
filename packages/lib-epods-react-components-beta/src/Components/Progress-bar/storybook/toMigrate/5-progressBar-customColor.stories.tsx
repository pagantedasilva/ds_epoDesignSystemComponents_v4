import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { ProgressBar } from '../../';
import { engine } from '../../../../../.storybook/StyletronEngine';

export default {
	title: 'ProgressBar',
};

storiesOf('Information/ProgressBar', module).add('Progress Bar With Custom Color', () => (
	<StyletronProvider value={engine}>
		<ProgressBar value={40} showLabel barcolor="red" />
	</StyletronProvider>
));
