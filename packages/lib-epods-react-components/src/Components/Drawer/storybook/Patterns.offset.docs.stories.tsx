import { Primary } from '@storybook/addon-docs';
import React, { useEffect, useState } from 'react';
import { Drawer, DrawerProps, DrawerSubtitle, DrawerTitle } from '..';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Button } from '../../Button';

export default {
	title: 'Overlays/Drawer/Patterns/Offset',
	component: Drawer,
	argTypes: {
		...getStorybookBaseTableConfig,
		disableClearTooltip: {
			description: 'Clear tooltip is not displayed',
			table: {
				table: { category: 'Content' },
				type: {
					summary: 'Boolean',
				},
			},
			defaultValue: false,
			control: { type: 'boolean' }
		},
		noLateralMargins: {
			description: 'Removes the inner padding',
			table: {
				table: { category: 'Content' },
				type: {
					summary: 'Boolean',
				},
			},
			control: { type: 'boolean' },
		},
		dettachable: {
			description: 'Sets the status of the drawer',
			table: {
				table: { category: 'Content' },
				type: {
					summary: 'Boolean',
				},
			},
			control: { type: 'boolean' },
		},
		zIndex: {
			description: 'Sets the z-index attribute',
			table: {
				table: { category: 'Content' },
				type: {
					summary: 'number',
				},
			},
			control: { type: 'text' },
		},
		offset: {
			description: 'Adds a margin on the top, for the content and the close button',
			table: {
				table: { category: 'Content' },
				type: {
					summary: 'string',
				},
			},
			control: { type: 'text' },
		},
		isOpen: {
			table: {
				table: { category: 'Content' },
				type: {
					summary: 'Boolean',
				},
			},
			control: { type: 'boolean' },
			defaultValue: false
		},
		anchor: {
			description: 'Window side from which the drawer originates',
			table: {
				table: { category: 'Content' },
				type: {
					summary: "'top', 'bottom', 'left', 'right'",
				},
			},
			control: { disable: true, type: 'select', options: ['top', 'bottom', 'left', 'right'] },
		},
		closeable: {
			description: 'If true, adds a close drawer icon button',
			table: {
				table: { category: 'Content' },
				type: {
					summary: 'boolean',
				},
			},
			control: { type: 'boolean' },
			defaultValue: true
		},
		size: {
			description: 'Defines the size of the component',
			table: {
				table: { category: 'Content' },
				type: {
					summary: '\'default\', \'full\', \'auto\'',
				},
			},
			control: { type: 'select', options: ['default', 'full', 'auto'] },
			defaultValue: 'default'
		},
		maintitle: {
			description: 'Title on top of the drawer',
			table: {
				category: 'Content',
				type: {
					summary: 'ReactNode',
				},
			},
			control: { type: 'object' },
		},
		subtitle: {
			description: 'Subtitle on top of the drawer',
			table: {
				category: 'Content',
				type: {
					summary: 'ReactNode',
				},
			},
			control: { type: 'object' },
		},
		showBackdrop: {
			table: {
				table: { category: 'Content' },
				type: {
					summary: 'Boolean',
				},
			},
			control: { type: 'boolean' },
		},
		children: { table: { category: 'Content' } },
		onBackdropClick: { table: { category: 'Events' }, action: 'onBackdropClick' },
		onClose: { table: { category: 'Events' }, action: 'onClose' },
		onEscapeKeyDown: { table: { category: 'Events' }, action: 'onEscapeKeyDown' },
		id: { table: { category: 'Root item properties' } },
	},
	decorators: [
		Story => (
			<div
				style={{
					zIndex: 3
				}}
			>
				<Story />
			</div>
		),
	],
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					<Primary />
				</div>
			),
			source: {
				type: 'code',
				code: `<div>
				<Button
					className="m-m"
					onClick={() => {
						setOpenDrawer(true);
					}}
				>
					Open Drawer
				</Button>
				<Drawer
					{...args}
					anchor="left"
					offset="100px"
					isOpen={openDrawer}
					onClose={() => {
						setOpenDrawer(false);
					}}
				>
					<DrawerTitle>Title</DrawerTitle>
					<DrawerSubtitle>Subtitle</DrawerSubtitle>
					<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit lorem ipsum dolor sit amet</p>
					<Button className="m-m">Got it</Button>
				</Drawer>
			</div>`,
			},
		},
	},
};


export const Offset = ({ showBackdrop = false, ...args }: DrawerProps) => {
	const [openDrawer, setOpenDrawer] = useState(args.isOpen);
	useEffect(() => { setOpenDrawer(args.isOpen) }, [args.isOpen])
	return (
		<div>
			<Button
				className="m-m"
				onClick={() => {
					setOpenDrawer(true);
				}}
			>
				Open Drawer
			</Button>
			<Drawer
				{...args}
				showBackdrop={showBackdrop}
				anchor="left"
				offset="100px"
				isOpen={openDrawer}
				onClose={() => {
					setOpenDrawer(false);
				}}
			>
				<DrawerTitle>Title</DrawerTitle>
				<DrawerSubtitle>Subtitle</DrawerSubtitle>
				<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit lorem ipsum dolor sit amet</p>
				<Button className="m-m">Got it</Button>
			</Drawer>
		</div>
	);
};
