import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { ProgressBar as EpoProgressBar } from '../../..';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-pbar-' });

export default {
	title: 'ProgressBar',
};

storiesOf('ProgressBar', module).add('Progress Bar Base', () => (
	<StyletronProvider value={engine}>
		<EpoProgressBar value={40} />
	</StyletronProvider>
));
