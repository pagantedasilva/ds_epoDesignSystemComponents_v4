import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { DemoDialog } from './story-components';
import { engine } from '../../../../../.storybook/StyletronEngine';

export default {
	title: 'Dialog',
};

storiesOf('Overlays/Dialog', module)
	.add('Dialog', () => (
		<StyletronProvider value={engine}>
			<DemoDialog />
		</StyletronProvider>
	));
