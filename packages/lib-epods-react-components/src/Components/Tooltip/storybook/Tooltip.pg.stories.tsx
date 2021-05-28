import React from 'react';
import { TooltipDoc as Tooltip } from './TooltipDoc';
import { Button } from '../../Button';
import { Link } from '../../Link';
import { TooltipProps } from '../';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Overlays/Tooltip',
	component: Tooltip,
	argTypes: {
		placement: { table: { category: 'Theming and layout' }, defaultValue: 'right' },
		showArrow: { table: { category: 'Theming and layout' }, defaultValue: true },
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
					<style>
						{
							' .sbdocs.sbdocs-content {max-width: none;width: 99%;} .sbdocs.sbdocs-wrapper{padding: 0}  #anchor--drupal-overlays-dialog--info     {position: relative; z-index: 100;} .docstable table tr th:not(:first-child):not(:last-child), .docstable table tr td:not(:first-child):not(:last-child) { display: none }'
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

export const PlaygroundLite = ({ placement = 'right', ...args }: TooltipProps) => {
	return (
		<div className="py-m my-0 mx-auto">
			<Tooltip
				{...args}
				initialState={{ isOpen: true }}
				content="Tooltips display short messages"
				placement={placement}
			>
				<span>
					<Button theme="primary">Hover here</Button>
				</span>
			</Tooltip>
		</div>
	);
};
