import React from 'react';
import { Tooltip } from '../';
import { Button } from '../../Button';
import { TooltipProps } from '../';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { Link } from '../../Link';
export default {
	title: 'Drupal/Overlays/Tooltip',
	component: Tooltip,
	argTypes: {
		placement: {
			table: { category: 'Theming and layout' },
			defaultValue: 'bottom',
			options: ['top', 'bottom', 'left', 'right', 'auto'],
		},

		iconBefore: { table: { disable: true } },
		apps: { table: { disable: true } },
		iconAfter: { table: { disable: true } },
		link: { table: { disable: true } },
		position: { table: { disable: true } },
		anchor: { table: { disable: true } },
		BodyStyle: { table: { disable: true } },

		children: { table: { disable: true } },
		initialState: { table: { disable: true } },
		content: { table: { disable: true } },
		triggerType: { table: { category: 'Control' } },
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
		inputRef: { table: { disable: true } },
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
					<style>{playgroundStyles}</style>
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

export const PlaygroundLite = ({ placement = 'right' as any, ...args }: TooltipProps) => {
	return (
		<div className="py-m my-0 pl-l d-flex" style={{ width: 'fit-content', height: '13rem', alignItems: 'center', marginLeft: '20rem' }}>
			<Tooltip
				{...args}
				initialState={{ isOpen: true }}
				content="Download invoice"
				placement={placement}
			>
				<span>
					<Button theme="primary">Hover here</Button>
				</span>
			</Tooltip>
		</div>
	);
};
