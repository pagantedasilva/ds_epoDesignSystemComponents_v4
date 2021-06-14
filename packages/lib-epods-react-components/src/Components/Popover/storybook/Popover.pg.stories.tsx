import React, { useState } from 'react';
import { StatefulPopoverDoc as StatefulPopover, IPropTypes } from './PopoverDoc';
import { Button } from '../../Button';
import { Link } from '../../Link';
import { Input } from '../../Input';
import { Popover, PopoverProps } from '../';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { ISmartProps } from '../typesStateless';
import { Dropdown } from '../../Dropdown';
import { Value } from '../../Dropdown/types';
import { StatefulTooltip } from 'baseui/tooltip';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Overlays/StatefulPopover',
	component: StatefulPopover,
	argTypes: {
		placement: { table: { category: 'Theming and layout' }, defaultValue: 'right' },
		showArrow: { table: { category: 'Theming and layout' }, defaultValue: true },
		BgColor: { table: { category: 'Theming and layout' } },
		children: { table: { disable: true } },
		content: { table: { disable: true } },
		triggerType: { table: { category: 'Control' } },
		accessibilityType: { table: { disable: true } },
		mountNode: { table: { disable: true } },
		focusLock: { table: { disable: true } },
		autoFocus: { table: { disable: true } },
		returnFocus: { table: { disable: true } },
		dismissOnClickOutside: { table: { disable: true } },
		dismissOnEsc: { table: { disable: true } },
		ignoreBoundary: { table: { category: 'Control' }, defaultValue: true },
		popperOptions: { table: { disable: true } },
		renderAll: { table: { disable: true } },
		isOpen: { table: { disable: true } },
		initialState: { table: { category: 'Control' }, defaultValue: { isOpen: true } },
		stateReducer: { table: { disable: true } },
		onMouseEnterDelay: { table: { disable: true } },
		onMouseLeaveDelay: { table: { disable: true } },
		animateOutTime: { table: { disable: true } },
		onBlur: { table: { disable: true } },
		onFocus: { table: { disable: true } },
		onClose: { table: { disable: true } },
		onOpen: { table: { disable: true } },
		// -----------------------------------
		id: { table: { disable: true } },
		key: { table: { disable: true } },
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
							background: #333;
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
	placement = 'left',
	initialState = { isOpen: true },
	dismissOnEsc = true,
	dismissOnClickOutside = true,
	ignoreBoundary = true,
	...args
}: IPropTypes) => (
	<div
		className="py-xl my-0"
		style={{
			width: '600px',
		}}
	>
		<StatefulPopover
			{...args}
			placement={placement}
			initialState={initialState}
			dismissOnEsc={dismissOnEsc}
			dismissOnClickOutside={dismissOnClickOutside}
			ignoreBoundary={ignoreBoundary}
			/* overrides={{
				Inner: { style: { backgroundColor: 'white', color: '#333' } },
				Arrow: { style: { backgroundColor: 'white' } },
			}} */
			content={({ close }) => (
				<div style={{ maxWidth: '350px' }}>
					<p>
						Content render prop is passed a <code>close()</code> callback so it you can manually trigger
						popover close from within
					</p>
					<Button theme="tertiary" onClick={close}>
						Close
					</Button>
				</div>
			)}
		>
			<Button>Open popover</Button>
		</StatefulPopover>
	</div>
);
