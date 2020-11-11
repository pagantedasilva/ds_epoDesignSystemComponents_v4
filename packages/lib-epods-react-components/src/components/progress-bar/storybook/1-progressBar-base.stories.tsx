import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { ProgressBar } from '../../..';
import { Client as Styletron } from 'styletron-engine-atomic';
import { DocProgressBar } from '../doc';
export const engine = new Styletron({ prefix: 'epo-pbar-' });

export default {
	title: 'ProgressBar',
};

storiesOf('Information/ProgressBar', module)
	.add('ProgressBar', () => (
		<StyletronProvider value={engine}>
			<ProgressBar value={40} />
		</StyletronProvider>
	));
