import React from 'react';
import { storiesOf } from '@storybook/react';
import DrawerExample from './DrawerExample';
import { Provider as StyletronProvider } from 'styletron-react';
import { select, boolean } from '@storybook/addon-knobs';

import { engine } from './1-drawer-right.stories';
import { Drawer } from '..';
import { DocDrawer } from '../doc';

export default {
	title: 'Drawer',
};

// let expanded = false;
storiesOf('Drawer', module)
	.addParameters({
		info: { disable: false, propTables: [DocDrawer], inline: true },
	})
	.add('Drawer Playground', () => (
		<StyletronProvider value={engine}>
			<Drawer
				isOpen={boolean('isOpen', false)}
				anchor={select(
					'anchor',
					{
						left: 'left',
						right: 'right',
						top: 'top',
						bottom: 'bottom',
					},
					'left',
				)}
				size={select(
					'size',
					{
						default: 'default',
						full: 'full',
						auto: 'auto',
					},
					'left',
				)}
			>
				
				<p>
						Content
					</p>
				
			</Drawer>
		</StyletronProvider>
	));
