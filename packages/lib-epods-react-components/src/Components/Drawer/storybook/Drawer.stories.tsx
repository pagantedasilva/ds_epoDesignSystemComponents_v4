import React, { useState } from 'react';
import MemoDrawer, { Drawer, IPropTypes } from './DrawerDoc';
import { DrawerSubtitle, DrawerTitle } from '..';
import { Button } from '../../Button';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { useStyletron } from '../../../Themes';
import { Textarea } from '../../Textarea';
import { Drawer as _Drawer } from '../';
import { FormControl } from '../../Form-control';

export default {
	title: 'Overlays/Drawer',
	component: Drawer,
	argTypes: {
		isOpen: { table: { category: 'Control' } },
		anchor: { table: { category: 'Control' } },
		closeable: { table: { category: 'Control' } },
		size: { table: { category: 'Control' } },
		offset: { table: { category: 'Control' } },
		zIndex: { table: { category: 'Control' } },
		showBackdrop: { table: { category: 'Control' } },
		children: { table: { category: 'Content' } },
		maintitle: { table: { category: 'Content' } },
		subtitle: { table: { category: 'Content' } },
		onBackdropClick: { table: { category: 'Events' }, action: 'onBackdropClick' },
		onClose: { table: { category: 'Events' }, action: 'onClose' },
		onEscapeKeyDown: { table: { category: 'Events' }, action: 'onEscapeKeyDown' },
		id: { table: { category: 'Root item properties' } },
		...getStorybookBaseTableConfig,
	},
	decorators: [
		Story => (
			<div
				style={{
					backgroundColor: '#f2f2f2',
					minHeight: '40rem',
					margin: '-1em',
					height: '100vh',
					overflowY: 'hidden',
				}}
			>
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
				<Button className="m-m">Got it</Button>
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
				<Button className="m-m">Got it</Button>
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
				<Button className="m-m">Got it</Button>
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
				<Button className="m-m">Got it</Button>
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
				offset="10rem"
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

export const RefOverrides = () => {
	const [isOpen, setIsOpen] = useState(false);
	const myRef = React.createRef();
	const [value, setValue] = React.useState('');

	const [css, theme] = useStyletron();

	const f = function(k: any, v: any) {
		return k && v && typeof v !== 'number' ? '' + v : v;
	};

	return (
		<div>
			<div
				style={{
					width: '60rem',
					padding: '1.6rem',
				}}
			>
				<_Drawer
					ref={myRef}
					overrides={{
						Backdrop: {
							style: {
								backgroundColor: 'var(--epods--color-lime-600)',
							},
						},
					}}
					anchor="left"
					isOpen={isOpen}
					onClose={() => {
						setIsOpen(false);
					}}
				>
					<DrawerTitle>Title</DrawerTitle>
					<DrawerSubtitle>Subtitle</DrawerSubtitle>
					<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit lorem ipsum dolor sit amet</p>
				</_Drawer>
			</div>
			<div className="m-xl p-l border rounded">
				<Button
					className="mb-l"
					onClick={() => {
						setIsOpen(true);
						setValue('Check console log \n -------------------------\n\n ' + JSON.stringify(myRef, f, 4));
						console.log('myRef :: ', myRef);
					}}
				>
					Press to get the REF
				</Button>
				<FormControl label="Ref result">
					<Textarea
						id="ref"
						readOnly
						value={value}
						className={`mb-l ${css({ minHeight: '20rem' })}`}
					></Textarea>
				</FormControl>

				<FormControl label="Override">
					<Textarea
						id="override"
						readOnly
						className={css({ minHeight: '30rem' })}
						value={JSON.stringify(
							{
								Backdrop: {
									style: {
										backgroundColor: 'var(--epods--color-lime-600)',
									},
								},
							},
							null,
							4,
						)}
					></Textarea>
				</FormControl>
			</div>
		</div>
	);
};
