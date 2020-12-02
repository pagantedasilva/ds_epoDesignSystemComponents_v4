import React from 'react';
import { storiesOf } from '@storybook/react';
import DrawerExample from './DrawerExample';
import { Provider as StyletronProvider } from 'styletron-react';
import { select, boolean } from '@storybook/addon-knobs';

import { engine } from './0-drawer-base.stories';
import { Drawer } from '..';
import { DocDrawer } from '../doc';

export default {
	title: 'Drawer',
};

// let expanded = false;
storiesOf('Playground|Overlays/Drawer', module)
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
					'auto',
				)}
			>
				<div
					style={{
						width: select(
							'sizeContent',
							{
								'100': '100px',
								'200': '200px',
								'600': '600px',
							},
							'100',
						),
					}}
				>
					Content
				</div>
			</Drawer>
		</StyletronProvider>
	));
