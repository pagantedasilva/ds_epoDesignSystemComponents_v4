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
		closeable: { table: { category: 'Control' }, defaultValue: false },
		size: { table: { category: 'Control' } },
		offset: {
			table: {
				category: 'Control'
			}, name: <>{'offset'} <small style={{ color: '#666' }}>{'(e.g.: 50px)'}</small></>
		},
		showBackdrop: { table: { category: 'Control' }, defaultValue: false },
		zIndex: { table: { disable: true } },
		children: { table: { disable: true } },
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
						{`
						table.docblock-argstable {
							position: relative;
							z-index: 9999999999999;
						}
						.docblock-argstable-body tr[title*="Hide"] td:first-child span {
							color: #333333;
							text-transform: none;
							font-size: var(--epods--font-size-p);
							font-family: var(--epods--font-secondary-semibold);
							font-weight: 100;
							letter-spacing: 0;
						}
						
						.docblock-argstable-body tr[title*="Hide"] td {
							background: #f7f7f7 !important;
							border-bottom: 0.1rem solid #d9d9d9;
						}
						
						.docblock-argstable-body tr:not([title*="Hide"]) td:first-child span {
							font-weight: 100;
						}
						
						tbody.docblock-argstable-body {
							border-radius: 0 !important;
							box-shadow: 0 0 0 0.1rem var(--epods--color-bluegrey-100) !important;
						}
						
						.sbdocs.sbdocs-preview {
							border: 0.1rem solid var(--epods--color-bluegrey-100) !important;
							box-shadow: none;
							border-radius: 0;
						}
						
						.os-content {
							padding-left: 0.6rem !important;
							background: #f7f7f7;
							border-bottom: 0.1rem solid #d9d9d9;
						}
						
						button[title="Reset controls"] {
							border-radius: 0.4rem;
							height: 3rem;
							margin-top: -0.6rem;
							background: white;
							color: var(--epods--color-bluegrey-500);
						}

						thead.docblock-argstable-head tr th {
    color: #333 !important;
}

.os-content pre {
    background: #333 !important;
    margin-left: -0.6rem;
}
.os-content button {

							height: 3rem;
							width: 3rem;
							border-radius: 0;
							margin-top: 0.5rem;
							margin-left: 0;

							color: #333;
						}
						
						.sbdocs.sbdocs-preview {
							margin-top: 0;
						}
						.sbdocs.sbdocs-content {max-width: none;width: 99.6%;} .sbdocs.sbdocs-wrapper{padding: 0}  #anchor--drupal-overlays-dialog--info     {position: relative; z-index: 100;} .docstable table tr th:not(:first-child):not(:last-child), .docstable table tr td:not(:first-child):not(:last-child) { display: none }
						`}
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
	showBackdrop = true,
	...args
}: IPropTypes) => {
	const [openDrawer1, setOpenDrawer1] = useState(false);
	const [openDrawer2, setOpenDrawer2] = useState(true);
	const [openDrawer3, setOpenDrawer3] = useState(false);
	const [openDrawer4, setOpenDrawer4] = useState(false);
	const [detail, showDetail] = useState(false);
	return (
		<div className="p-m" style={{ height: '400px' }}>
			<Button
				className="m-s"
				onClick={() => {
					setOpenDrawer1(true);
				}}
				iconBefore="arrow_upward"
			></Button>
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
				<p className="mt-l">
					Lorem ipsum dolor sit amet, consectetur adipiscing elit lorem ipsum dolor sit amet
				</p>
			</Drawer>
			<Button
				className="m-s"
				onClick={() => {
					setOpenDrawer2(true);
				}}
				iconBefore="arrow_back"
			></Button>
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
				<p className="mt-l">
					Lorem ipsum dolor sit amet, consectetur adipiscing elit lorem ipsum dolor sit amet
				</p>
			</Drawer>
			<Button
				className="m-s"
				onClick={() => {
					setOpenDrawer3(true);
				}}
				iconBefore="arrow_forward"
			></Button>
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
				<p className="mt-l">
					Lorem ipsum dolor sit amet, consectetur adipiscing elit lorem ipsum dolor sit amet
				</p>
			</Drawer>
			<Button
				className="m-s"
				onClick={() => {
					setOpenDrawer4(true);
				}}
				iconBefore="arrow_downward"
			></Button>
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
				<p className="mt-l">
					Lorem ipsum dolor sit amet, consectetur adipiscing elit lorem ipsum dolor sit amet
				</p>
			</Drawer>
		</div>
	);
};
