import React from 'react';

import { DocButtonGroup as _ButtonGroup, IPropTypes } from './ButtonGroupDoc';
import { Button } from '../../Button';
import { Tooltip } from '../../Tooltip';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { ButtonGroup } from '..';
export default {
	title: 'Drupal/Basics/Button-group',
	component: _ButtonGroup,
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
			<ButtonGroup id="id-group" onClick={(e, i) => onClickHandle(e, i)} selected={selected} {...args}>
				<Tooltip content="Applications" placement="bottomLeft" popperOptions={{
					modifiers: {
						preventOverflow: { enabled: false },
						hide: { enabled: false }
					},
				}}>
					<Button iconBefore="apps" aria-label="Applications"></Button>
				</Tooltip>
				<Button>Option 01</Button>
				<Button iconBefore="edit">Option 02</Button>
				<Button iconAfter="chevron_right">Option 03</Button>
			</ButtonGroup>
		</div>
	);
};
