import React from 'react';

import { DocButtonGroup as ButtonGroup, IPropTypes } from './ButtonGroupDoc';
import { Button } from '../../Button';
import { StatefulTooltip } from '../../Tooltip';
import { Popover } from '../../Popover';
import { StatefulMenu } from 'baseui/menu';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { MIcon } from '../../Icon';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
export default {
	title: 'Drupal/Basics/Button-group',
	component: ButtonGroup,
	argTypes: {
		theme: { table: { category: 'Theming and layout' } },
		disabled: { table: { category: 'Theming and layout' } },
		shape: { table: { disable: true } },
		size: { table: { disable: true } },
		children: { table: { disable: true } },
		mode: { table: { category: 'Control' } },
		selected: { table: { category: 'Control' } },
		onClick: { table: { disable: true } },
		ariaLabel: { table: { disable: true } },
		id: { table: { disable: true } },
		ref: { table: { disable: true } },
		className: { table: { disable: true } },
		'root-ref': { table: { disable: true } },
		'root-role': { table: { disable: true } },
		'root-tabindex': { table: { disable: true } },
		'root-props': { table: { disable: true } },
	},
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>
						{playgroundStyles}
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

export const PlaygroundLite = (args: IPropTypes) => {
	const [selected, setSelected] = React.useState<any>([4]);

	const onClickHandle = (_event, index) => {
		if (index >= 0) {
			console.log(index);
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

	return (
		<div className="p-m">
			<ButtonGroup id="id-group" aria-label="ButtonGroup" onClick={onClickHandle} selected={selected} {...args}>
				<Button iconBefore="apps"></Button>
				<Button>Option 01</Button>
				<Button iconBefore="edit">Option 02</Button>
				<Button iconAfter="chevron_right">Option 03</Button>
			</ButtonGroup>
		</div>
	);
};
