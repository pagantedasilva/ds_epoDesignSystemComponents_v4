import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { ProgressBar as EpoProgressBar } from '../../..';

import { engine } from './1-progressBar-base.stories';

export default {
	title: 'ProgressBar',
};

storiesOf('Information/ProgressBar', module).add('Progress Bar With Custom Color', () => (
	<StyletronProvider value={engine}>
		<EpoProgressBar value={40} showLabel barcolor="red" />
	</StyletronProvider>
));
