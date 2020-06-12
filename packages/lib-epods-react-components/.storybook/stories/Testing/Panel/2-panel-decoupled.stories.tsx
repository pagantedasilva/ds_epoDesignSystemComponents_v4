import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Panel as EpoPanel, DecoupledPanel as EpoDecoupledPanel } from '../../../../src';
import { withKnobs, text, boolean } from '@storybook/addon-knobs';

import { engine } from '../../0-Welcome.stories';

export default {
	title: 'Panel',
	decorators: [withKnobs],
};

storiesOf('Panel', module).add('Panel Decoupled', () => (
	<StyletronProvider value={engine}>
		<div style={{ width: '400px', margin: '25px', marginTop: '25px' }}>
			<EpoDecoupledPanel expanded>Panel content</EpoDecoupledPanel>
		</div>
	</StyletronProvider>
));
