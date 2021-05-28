import React from 'react';

import { DocButtonGroup as _ButtonGroup, IPropTypes } from './ButtonGroupDoc';
import { Button } from '../../Button';
import { StatefulTooltip } from '../../Tooltip';
import { Popover } from '../../Popover';
import { StatefulMenu } from 'baseui/menu';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { MIcon } from '../../Icon';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Basics/Button-group',
	component: _ButtonGroup,
	argTypes: {
		theme: { table: { category: 'Theming and layout' } },
		disabled: { table: { category: 'Theming and layout' } },
		shape: { table: { category: 'Theming and layout' } },
		size: { table: { category: 'Theming and layout' } },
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
						{
							' .sbdocs.sbdocs-content {max-width: none;width: 99%;} .sbdocs.sbdocs-wrapper{padding: 0}  .docstable table  tr th:not(:first-child):not(:last-child), .docstable table tr td:not(:first-child):not(:last-child) { display: none }'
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

export const PlaygroundLite = (args: IPropTypes) => {
	const [selected, setSelected] = React.useState<any>([4]);

	const onClickHandle = (_event, index) => {
		if (index) {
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
			<_ButtonGroup id="id-group" aria-label="ButtonGroup" onClick={onClickHandle} selected={selected} {...args}>
				<Button iconBefore="apps"></Button>
				<Button shape="first">Option 01</Button>
				<Button iconBefore="edit">Option 02</Button>
				<Button iconAfter="chevron_right">Option 03</Button>
			</_ButtonGroup>
		</div>
	);
};
