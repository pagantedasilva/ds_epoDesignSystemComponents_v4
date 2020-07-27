import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Panel as EpoPanel } from '../../..';
import { withKnobs } from '@storybook/addon-knobs';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-panel-' });

export default {
	title: 'Panel',
	decorators: [withKnobs],
};

storiesOf('Panel', module).add('Panel Base', () => (
	<StyletronProvider value={engine}>
		<div style={{ width: '400px', margin: '25px', marginTop: '25px' }}>
			<EpoPanel title="Title">Panel content</EpoPanel>
		</div>
	</StyletronProvider>
));
