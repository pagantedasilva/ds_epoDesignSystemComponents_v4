import React from 'react';

import { IPropTypes } from './ButtonGroupDoc';
import { Button, TButton } from '../../Button';

import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { ButtonGroup } from '..';
import { Tooltip } from '../../Tooltip';
import { DropdownButton } from '../../Dropdown-button';
import { Badge } from '../../Badge';
import { TItem } from '../../Dropdown-button/types';
import { Popover, StatefulPopover } from '../../Popover';
import { withTooltip } from '../../../Utilities/hoc/withTooltip';

export default {
	title: 'Drupal/Basics/Button-group/Tooltips',
	component: ButtonGroup,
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
				code: `export const ButtonsWithTooltips = (args: IPropTypes) => {
	const [selected, setSelected] = React.useState<any>([1]);

	const onClickHandle = (_event, index) => {
		if (index >= 0) {
			if (args.mode === 'checkbox') {
				if (!selected.includes(index)) {
					setSelected([...selected, index]);
				} else {
					setSelected(selected.filter(value => value !== index));
				}
			} else {
				setSelected(index);
			}
		}
	};
	
	const WithPopover = ({ ...args }: any) => {
		return (
			<StatefulPopover 
				content={<PlaceholderComponent />} 
				triggerType="hover"
				inverted>
				<Button {...args}></Button>
			</StatefulPopover>
		);
	};

	const TooltipButton = withTooltip(Button);

	return (
		<div className="p-m d-flex">
			<ButtonGroup {...args} id="id-group" aria-label="ButtonGroup" 
				onClick={onClickHandle} selected={selected}>
				<TButton
					tooltip={{
						content: 'Go to applications',
						placement: 'bottomLeft',
					}}
				>TButton component</TButton>
				<TooltipButton tooltip={{
						content: 'Manager page',
						placement: 'bottomLeft',
					}}>
					Tooltip HOC
				</TooltipButton>
				<WithPopover>Popover</WithPopover>
			</ButtonGroup>	
		</div>
	);
};`
			},
		},
	},
};

export const Example = (args: IPropTypes) => {
	const [selected, setSelected] = React.useState<any>([1]);

	const onClickHandle = (_event, index) => {
		if (index >= 0) {
			if (args.mode === 'checkbox') {
				if (!selected.includes(index)) {
					setSelected([...selected, index]);
				} else {
					setSelected(selected.filter(value => value !== index));
				}
			} else {
				setSelected(index);
			}
		}
	};

	const WithPopover = ({ ...args }: any) => {
		return (
			<StatefulPopover
				content={<PlaceholderComponent />}
				placement='right'
				inverted>
				<Button {...args}></Button>
			</StatefulPopover>
		);
	};

	const TooltipButton = withTooltip(Button);

	return (
		<div className="p-m pb-xl d-flex">
			<ButtonGroup {...args} id="id-group" aria-label="ButtonGroup"
				onClick={onClickHandle} selected={selected} theme="tertiary">
				<TButton
					tooltip={{
						content: 'Go to applications',
						placement: 'bottomLeft',
					}}
				>TButton component</TButton>
				<TooltipButton tooltip={{
					content: 'Manager page',
					placement: 'bottomLeft',
				}}>
					Tooltip HOC
				</TooltipButton>
				<WithPopover data-title="Press to open the popover"
					style={{ "--epods--title-tooltip-right": '0px' }}>Popover</WithPopover>
			</ButtonGroup>
		</div>
	);
};
