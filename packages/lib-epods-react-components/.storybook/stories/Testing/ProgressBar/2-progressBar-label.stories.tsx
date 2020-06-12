import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { ProgressBar as EpoProgressBar } from '../../../../src';

import { engine } from '../../0-Welcome.stories';

export default {
	title: 'ProgressBar',
};

storiesOf('ProgressBar', module).add('Progress Bar Label', () => (
	<StyletronProvider value={engine}>
		<EpoProgressBar value={40} showLabel />
	</StyletronProvider>
));
