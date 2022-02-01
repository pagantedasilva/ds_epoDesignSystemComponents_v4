import React from 'react';
import { StatefulPopover, StatefulPopoverProps, Popover } from '../';
import { Button } from '../../Button';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Overlays/StatefulPopover',
	component: StatefulPopover,
	argTypes: {
		accessibilityType: {
			table: {
				type: {
					summary: "'tooltip' | 'menu' | 'none'",
					//detail: 'something really really long',
					// type: 'tooltip' | 'menu' | 'none',
					defaultValue: 'none',
				},
				defaultValue: 'none',
				category: 'Theming and layout',
				disable: false
			},
			defaultValue: 'none',
			options: ['tooltip', 'menu', 'none'],
			description: 'Controls how this popover behaves for screen readers and other assistive devices',
			type: { name: 'string', required: false },
			control: { type: 'select' }
		},
		focusLock: {
			table: { category: 'Theming and layout', disable: false },
			defaultValue: false,
			//options: ['top', 'bottom', 'left', 'right', 'auto'],
			description: 'If true, focus will be locked to the popover contents',
			control: { type: 'boolean' }
		},
		autoFocus: {
			table: { category: 'Theming and layout', disable: false },
			defaultValue: false,
			//options: ['top', 'bottom', 'left', 'right', 'auto'],
			description: 'If true, focus will shift to the first interactive element within the popover',
			control: { type: 'boolean' }
		},
		returnFocus: {
			table: { category: 'Theming and layout', disable: false },
			defaultValue: true,
			//options: ['top', 'bottom', 'left', 'right', 'auto'],
			description: 'If true, focus will shift back to the original element after popover closes. Set this to false if focusing the original element triggers the popover.',
			control: { type: 'boolean' }
		},
		ignoreBoundary: {
			table: { category: 'Theming and layout', disable: true },
			defaultValue: false,
			//options: ['top', 'bottom', 'left', 'right', 'auto'],
			description: 'If true, popover element will not avoid element boundaries',
			control: { type: 'boolean' }
		},
		onMouseEnterDelay: {
			table: { category: 'Theming and layout', disable: true },
			defaultValue: 'auto',
			//options: ['top', 'bottom', 'left', 'right', 'auto'],
			description: 'Number of milliseconds to wait before showing the popover after mouse enters the trigger element',
			control: { type: 'number' }
		},
		onMouseLeaveDelay: {
			table: { category: 'Theming and layout', disable: true },
			//defaultValue: 'auto',
			//options: ['top', 'bottom', 'left', 'right', 'auto'],
			description: 'Number of milliseconds to wait before hiding the popover after mouse leaves the trigger element',
			//control: { type: 'select' }
		},
		placement: {
			table: { category: 'Theming and layout', disable: false },
			defaultValue: 'auto',
			options: ['top', 'bottom', 'left', 'right', 'auto'],
			description: 'Controls how to position the popover relative to the target.',
			control: { type: 'select' }
		},
		mountNode: {
			table: { category: 'Theming and layout', disable: true },
			//defaultValue: 'auto',
			//options: ['top', 'bottom', 'left', 'right', 'auto'],
			description: 'Defines where to mount the popover. It accepts an HTMLElement',
			//control: { type: 'select' }
		},
		animateOutTime: {
			table: { category: 'Theming and layout', disable: true },
			//defaultValue: 'auto',
			//options: ['top', 'bottom', 'left', 'right', 'auto'],
			description: 'Number of milliseconds used to fade out the popover',
			control: { type: 'number' }
		},
		popperOptions: {
			table: { category: 'Theming and layout', disable: true },
			//defaultValue: 'auto',
			//options: ['top', 'bottom', 'left', 'right', 'auto'],
			description: 'Popper options override https://popper.js.org/popper-documentation.html#Popper.Defaults.',
			//control: { type: 'select' }
		},
		renderAll: {
			table: { category: 'Theming and layout', disable: true },
			defaultValue: false,
			//options: ['top', 'bottom', 'left', 'right', 'auto'],
			description: 'Renders all popover content for SEO purposes regardless of popover isOpen state',
			control: { type: 'boolean' }
		},
		children: {
			table: { category: 'Theming and layout', disable: true },
			//defaultValue: 'auto',
			//options: ['top', 'bottom', 'left', 'right', 'auto'],
			description: 'The content that will trigger the popover',
			//control: { type: 'select' }
		},
		content: {
			table: { category: 'Theming and layout', disable: true },
			//defaultValue: 'auto',
			//options: ['top', 'bottom', 'left', 'right', 'auto'],
			description: 'The content of the popover',
			//control: { type: 'select' }
		},
		dismissOnClickOutside: {
			table: { category: 'Theming and layout', disable: false },
			defaultValue: true,
			//options: ['top', 'bottom', 'left', 'right', 'auto'],
			description: 'Dismiss the popover when click outside of the popover itself',
			control: { type: 'boolean' }
		},
		dismissOnEsc: {
			table: { category: 'Theming and layout', disable: false },
			defaultValue: true,
			//options: ['top', 'bottom', 'left', 'right', 'auto'],
			description: 'Dismiss the popover when click the escape key on a keyboard',
			control: { type: 'boolean' }
		},
		isOpen: {
			table: { category: 'Theming and layout', disable: true },
			defaultValue: false,
			//options: ['top', 'bottom', 'left', 'right', 'auto'],
			description: 'Sets the status of the tooltip',
			control: { type: 'boolean' }
		},
		initialState: {
			table: { category: 'Theming and layout', disable: true },
			defaultValue: { isOpen: false },
			//options: ['top', 'bottom', 'left', 'right', 'auto'],
			description: 'Sets the initial state for the stateful-tooltip',
			//control: { type: 'select' }
		},
		onBlur: {
			table: { category: 'Theming and layout', disable: true },
			//defaultValue: 'auto',
			//options: ['top', 'bottom', 'left', 'right', 'auto'],
			description: 'Calls an onBlur event',
			//control: { type: 'select' }
		},
		onFocus: {
			table: { category: 'Theming and layout', disable: true },
			//defaultValue: 'auto',
			//options: ['top', 'bottom', 'left', 'right', 'auto'],
			description: '	Calls an onFocus event',
			//control: { type: 'select' }
		},
		onOpen: {
			table: { category: 'Theming and layout', disable: true },
			//defaultValue: 'auto',
			options: ['top', 'bottom', 'left', 'right', 'auto'],
			//description: 'Calls an onOpen event',
			//control: { type: 'select' }
		},
		onClose: {
			table: { category: 'Theming and layout', disable: true },
			//defaultValue: 'auto',
			options: ['top', 'bottom', 'left', 'right', 'auto'],
			//description: 'Calls an onClose event',
			//control: { type: 'select' }
		},
		size: {
			table: { category: 'Theming and layout' },
			defaultValue: 'default',
			options: ['mini', 'compact', 'default', 'large'],
			description: 'Size of the popover',
			control: { type: 'select' }
		},
		// --------------------------------
		showArrow: { table: { disable: true }, defaultValue: true },
		BgColor: { table: { disable: true } },
		triggerType: { table: { disable: true } },
		stateReducer: { table: { disable: true } },
		overrides: { table: { disable: true } },
		anchorProps: { table: { disable: true } },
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
		/* -------------------------------------------- */
	},
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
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
}: StatefulPopoverProps) => (
	<div className="d-flex" style={{ height: '200px', width: '100%', alignItems: 'center', justifyContent: 'center' }}>
		<StatefulPopover
			{...args}
			placement={placement}
			initialState={initialState}
			dismissOnEsc={dismissOnEsc}
			dismissOnClickOutside={dismissOnClickOutside}
			ignoreBoundary={ignoreBoundary}
			content={({ close }) => (
				<div style={{ maxWidth: '350px' }}>
					<p>Check the following link for more information:</p>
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
