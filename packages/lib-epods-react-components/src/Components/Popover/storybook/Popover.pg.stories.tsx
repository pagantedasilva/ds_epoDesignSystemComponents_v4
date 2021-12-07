import React from 'react';
import { StatefulPopover, IPropTypes } from './PopoverDoc';
import { Button } from '../../Button';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Overlays/StatefulPopover',
	component: StatefulPopover,
	argTypes: {
		placement: {
			table: { category: 'Theming and layout' },
			defaultValue: 'auto',
			options: ["top", "bottom", "left", "right", "auto"]
		},
		showArrow: { table: { disable: true }, defaultValue: true },
		BgColor: { table: { disable: true } },
		children: { table: { disable: true } },
		content: { table: { disable: true } },
		triggerType: { table: { disable: true } },
		accessibilityType: { table: { disable: true } },
		mountNode: { table: { disable: true } },
		focusLock: { table: { disable: true } },
		autoFocus: { table: { disable: true } },
		returnFocus: { table: { disable: true } },
		dismissOnClickOutside: { table: { disable: true } },
		dismissOnEsc: { table: { disable: true } },
		ignoreBoundary: { table: { disable: true }, defaultValue: true },
		popperOptions: { table: { disable: true } },
		renderAll: { table: { disable: true } },
		isOpen: { table: { disable: true } },
		initialState: { table: { disable: true }, defaultValue: { isOpen: true } },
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
<<<<<<< HEAD
						{playgroundStyles}
=======
						{`
						.docblock-argstable-body tr[title*="Hide"] td:first-child span {
							text-transform: none;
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
		className="d-flex"
		style={{ height: '20rem', width: '100%', alignItems: 'center', justifyContent: 'center' }}
	>
		<StatefulPopover
			{...args}
			placement={placement}
			initialState={initialState}
			dismissOnEsc={dismissOnEsc}
			dismissOnClickOutside={dismissOnClickOutside}
			ignoreBoundary={ignoreBoundary}
			content={({ close }) => (
				<div style={{ maxWidth: '35rem' }} >
					<p>
						Check the following link for more information:
					</p>
					<Button theme="tertiary" onClick={close} iconBefore="open_in_new">
						Open all notifications
					</Button>
				</div>
			)}
		>
			<Button iconBefore="info" theme="tertiary-phantom"></Button>
		</StatefulPopover>
	</div>
);
