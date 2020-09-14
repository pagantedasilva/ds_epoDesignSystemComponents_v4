import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { ProgressBar as EpoProgressBar } from '../../..';

import { engine } from './1-progressBar-base.stories';

export default {
	title: 'ProgressBar',
};

storiesOf('Information/ProgressBar/Examples', module).add('Progress Bar Label', () => (
	<StyletronProvider value={engine}>
		<EpoProgressBar value={40} showLabel barType="thick" />
	</StyletronProvider>
));
