import React from 'react';
import { storiesOf } from '@storybook/react';
import DrawerExample from '../../Examples/DrawerExample';
import { Provider as StyletronProvider } from 'styletron-react';
import { select } from '@storybook/addon-knobs';

import { engine } from '../../0-Welcome.stories';

export default {
	title: 'Drawer',
};

// let expanded = false;
storiesOf('Drawer', module)
	.addParameters({
		info: { disable: false, propTables: [DrawerExample], inline: true },
	})
	.add('Drawer Playground', () => (
		<StyletronProvider value={engine}>
			<DrawerExample
				type={select(
					'position',
					{
						left: 'left',
						right: 'right',
						top: 'top',
						bottom: 'bottom',
					},
					'left',
				)}
			/>
		</StyletronProvider>
	));
