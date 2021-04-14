import React, { useState } from 'react';
import MemoDrawer, { DocDrawer as Drawer, IPropTypes } from './DrawerDoc';
import '@epo/css-framework-alpha/lib/index.min.css';
import { DrawerSubtitle, DrawerTitle } from '..';
import { Button } from '../../Button';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';

export default {
	title: 'Overlays/Drawer',
	component: Drawer,
	argTypes: {
		isOpen: { table: { category: 'Control' } },
		anchor: { table: { category: 'Control' } },
		closeable: { table: { category: 'Control' } },
		size: { table: { category: 'Control' } },
		offset: { table: { category: 'Control' } },
		showBackdrop: { table: { category: 'Control' } },
		zIndex: { table: { category: 'Control' } },
		children: { table: { category: 'Content' } },
		maintitle: { table: { category: 'Content' } },
		subtitle: { table: { category: 'Content' } },
		onBackdropClick: { table: { category: 'Events' }, action: 'onBackdropClick' },
		onClose: { table: { category: 'Events' }, action: 'onClose' },
		onEscapeKeyDown: { table: { category: 'Events' }, action: 'onEscapeKeyDown' },
		id: { table: { category: 'Root item properties' } },
		...getStorybookBaseTableConfig,
		'aria-attr': { table: { category: 'Root item properties' } },
	},
	decorators: [
		Story => (
			<div style={{ backgroundColor: '#f2f2f2', minHeight: '400px', margin: '-1em' }}>
				<Story />
			</div>
		),
	],
	parameters: {
		docs: {
			source: {
				// type: 'code', // It shows all code of story not only the Drawer definition
			},
			description: {
				// component: ''
			},
		},
	},
};

export const Info = ({ ...args }: IPropTypes) => (
	<Drawer {...args} maintitle="Title" subtitle="subtitle">
		<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit lorem ipsum dolor sit amet</p>
	</Drawer>
);

export const DrawerTop = (args: IPropTypes) => {
	const [openDrawer, setOpenDrawer] = useState(false);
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
				showBackdrop={false}
				anchor="top"
				isOpen={openDrawer}
				onClose={() => {
					setOpenDrawer(false);
				}}
			>
				<DrawerTitle>Title</DrawerTitle>
				<DrawerSubtitle>Subtitle</DrawerSubtitle>
				<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit lorem ipsum dolor sit amet</p>
				<Button>Got it</Button>
			</Drawer>
		</div>
	);
};

export const DrawerBottom = (args: IPropTypes) => {
	const [openDrawer, setOpenDrawer] = useState(false);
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
				showBackdrop={false}
				anchor="bottom"
				isOpen={openDrawer}
				onClose={() => {
					setOpenDrawer(false);
				}}
			>
				<DrawerTitle>Title</DrawerTitle>
				<DrawerSubtitle>Subtitle</DrawerSubtitle>
				<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit lorem ipsum dolor sit amet</p>
				<Button>Got it</Button>
			</Drawer>
		</div>
	);
};

export const DrawerRight = (args: IPropTypes) => {
	const [openDrawer, setOpenDrawer] = useState(false);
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
				showBackdrop={false}
				anchor="right"
				isOpen={openDrawer}
				onClose={() => {
					setOpenDrawer(false);
				}}
			>
				<DrawerTitle>Title</DrawerTitle>
				<DrawerSubtitle>Subtitle</DrawerSubtitle>
				<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit lorem ipsum dolor sit amet</p>
				<Button>Got it</Button>
			</Drawer>
		</div>
	);
};

export const DrawerLeft = (args: IPropTypes) => {
	const [openDrawer, setOpenDrawer] = useState(false);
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
				showBackdrop={false}
				anchor="left"
				isOpen={openDrawer}
				onClose={() => {
					setOpenDrawer(false);
				}}
			>
				<DrawerTitle>Title</DrawerTitle>
				<DrawerSubtitle>Subtitle</DrawerSubtitle>
				<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit lorem ipsum dolor sit amet</p>
				<Button>Got it</Button>
			</Drawer>
		</div>
	);
};

export const DrawerOffset = (args: IPropTypes) => {
	const [openDrawer, setOpenDrawer] = useState(false);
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
				showBackdrop={false}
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
				<Button>Got it</Button>
			</Drawer>
		</div>
	);
};
