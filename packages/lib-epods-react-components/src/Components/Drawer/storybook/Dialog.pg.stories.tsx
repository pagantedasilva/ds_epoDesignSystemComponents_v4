import React, { useState } from 'react';
import MemoDrawer, { DocDrawer as Drawer, IPropTypes } from './DrawerDoc';
import { DrawerSubtitle, DrawerTitle } from '..';
import { Button } from '../../Button';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { DrawerLeft, DrawerBottom, DrawerRight, DrawerTop } from './Drawer.stories';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Overlays/Drawer',
	component: Drawer,
	argTypes: {
		isOpen: { table: { disable: true } },
		anchor: { table: { disable: true } },
		closeable: { table: { category: 'Control' } },
		size: { table: { category: 'Control' } },
		offset: { table: { category: 'Control' } },
		showBackdrop: { table: { category: 'Control' }, defaultValue: false },
		zIndex: { table: { disable: true } },
		children: { table: { category: 'Content' } },
		maintitle: { table: { category: 'Content' }, defaultValue: 'Title' },
		subtitle: { table: { category: 'Content' }, defaultValue: 'Subtitle' },
		onBackdropClick: { table: { disable: true } },
		onClose: { table: { disable: true } },
		onEscapeKeyDown: { table: { disable: true } },
		// -----------------------------------
		id: { table: { disable: true } },
		ref: { table: { disable: true } },
		className: { table: { disable: true } },
		'root-ref': { table: { disable: true } },
		'root-role': { table: { disable: true } },
		'root-tabindex': { table: { disable: true } },
		'root-props': { table: { disable: true } },
		name: { table: { disable: true } },
		tabIndex: { table: { disable: true } },
		'input-props': { table: { disable: true } },
	},
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>
						{
							'#anchor--drupal-overlays-dialog--info {position: relative; z-index: 100;} .docstable table tr th:not(:first-child):not(:last-child), .docstable table tr td:not(:first-child):not(:last-child) { display: none }'
						}
					</style>
					{/* <Title />
			<Subtitle />
			<Description /> */}
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
					{/* <Stories /> */}
				</div>
			),
		},
	},
};

export const PlaygroundLite = ({
	maintitle = 'Title',
	subtitle = 'Subtitle',
	showBackdrop = false,
	...args
}: IPropTypes) => {
	const [openDrawer1, setOpenDrawer1] = useState(false);
	const [openDrawer2, setOpenDrawer2] = useState(false);
	const [openDrawer3, setOpenDrawer3] = useState(false);
	const [openDrawer4, setOpenDrawer4] = useState(false);
	const [detail, showDetail] = useState(false);
	return (
		<div className="p-m d-flex justify-content-center">
			<section
				className="w-75 my-l mx-auto"
				style={{
					display: 'flex',
					flexDirection: 'column',
					flexWrap: 'nowrap',
				}}
			>
				<div style={{ margin: '0 auto' }}>
					<Button
						className="m-m"
						onClick={() => {
							setOpenDrawer1(true);
						}}
					>
						Open Drawer
					</Button>
					<Drawer
						{...args}
						maintitle={maintitle}
						subtitle={subtitle}
						showBackdrop={showBackdrop}
						anchor="top"
						isOpen={openDrawer1}
						onClose={() => {
							setOpenDrawer1(false);
						}}
					>
						<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit lorem ipsum dolor sit amet</p>
						<Button>Got it</Button>
					</Drawer>
				</div>
				<div style={{ display: 'flex', margin: '0 auto' }}>
					<div className="mr-l">
						<Button
							className="m-m"
							onClick={() => {
								setOpenDrawer2(true);
							}}
						>
							Open Drawer
						</Button>
						<Drawer
							{...args}
							maintitle={maintitle}
							subtitle={subtitle}
							showBackdrop={showBackdrop}
							anchor="left"
							isOpen={openDrawer2}
							onClose={() => {
								setOpenDrawer2(false);
							}}
						>
							<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit lorem ipsum dolor sit amet</p>
							<Button>Got it</Button>
						</Drawer>
					</div>
					<div className="ml-l">
						<Button
							className="m-m"
							onClick={() => {
								setOpenDrawer3(true);
							}}
						>
							Open Drawer
						</Button>
						<Drawer
							{...args}
							maintitle={maintitle}
							subtitle={subtitle}
							showBackdrop={showBackdrop}
							anchor="right"
							isOpen={openDrawer3}
							onClose={() => {
								setOpenDrawer3(false);
							}}
						>
							<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit lorem ipsum dolor sit amet</p>
							<Button>Got it</Button>
						</Drawer>
					</div>
				</div>
				<div style={{ margin: '0 auto' }}>
					<Button
						className="m-m"
						onClick={() => {
							setOpenDrawer4(true);
						}}
					>
						Open Drawer
					</Button>
					<Drawer
						{...args}
						maintitle={maintitle}
						subtitle={subtitle}
						showBackdrop={showBackdrop}
						anchor="bottom"
						isOpen={openDrawer4}
						onClose={() => {
							setOpenDrawer4(false);
						}}
					>
						<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit lorem ipsum dolor sit amet</p>
						<Button>Got it</Button>
					</Drawer>
				</div>
			</section>
		</div>
	);
};
