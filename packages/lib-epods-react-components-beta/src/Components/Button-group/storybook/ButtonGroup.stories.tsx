import React from 'react';

import { DocButtonGroup as ButtonGroup, IPropTypes } from './ButtonGroupDoc';
import { Button } from '../../Button';
import { StatefulTooltip } from '../../Tooltip';
import { Popover } from '../../Popover';
import { StatefulMenu } from 'baseui/menu';

export default {
	title: 'Basic/ButtonGroup',
	component: ButtonGroup,
	parameters: {
		docs: {
			source: {
				type: 'code', // It shows all code of story not only the button definition
			},
			description: {
				component:
					'Buttons provide cues for actions and events. These fundamental components allow users to process actions or navigate an experience.',
			},
		},
	},
};

const clickControl = (args, selected, index, setSelected) => {
	if (args.mode === 'checkbox') {
		if (!selected.includes(index)) {
			setSelected([...selected, index]);
		} else {
			setSelected(selected.filter(value => value !== index));
		}
	} else {
		setSelected(index);
	}
};

export const Base = (args: IPropTypes) => {
	const [selected, setSelected] = React.useState<any>([4]);

	const onClickHandle = (_event, index) => {
		clickControl(args, selected, index, setSelected);
	};
	return (
		<ButtonGroup {...args} ariaLabel="buttongroup" className="mr-xs" onClick={onClickHandle} selected={selected}>
			<Button shape="first">Primary</Button>
			<Button iconBefore="edit">Primary</Button>
			<Button iconAfter="edit">Primary</Button>
			<Button iconBefore="edit"></Button>
			<Button>Primary</Button>
			<Button>Primary</Button>
			<Button disabled>Primary</Button>
			<Button shape="last">Primary</Button>
		</ButtonGroup>
	);
};

export const Variants = (args: IPropTypes) => {
	const [selected, setSelected] = React.useState<any>([4]);

	const onClickHandle = (_event, index) => {
		clickControl(args, selected, index, setSelected);
	};
	return (
		<>
			<ButtonGroup {...args} mode={args.mode} theme="primary" onClick={onClickHandle} selected={selected}>
				<Button>Primary</Button>
				<Button iconBefore="edit">Primary</Button>
				<Button iconAfter="edit">Primary</Button>
				<Button iconBefore="edit"></Button>
				<Button>Primary</Button>
				<Button>Primary</Button>
				<Button disabled>Primary</Button>
				<Button>Primary</Button>
			</ButtonGroup>
			<ButtonGroup
				{...args}
				mode={args.mode}
				theme="secondary"
				className="mt-m"
				onClick={onClickHandle}
				selected={selected}
			>
				<Button>Primary</Button>
				<Button iconBefore="edit">Primary</Button>
				<Button iconAfter="edit">Primary</Button>
				<Button aria-hidden="true" iconBefore="edit"></Button>
				<Button>Primary</Button>
				<Button>Primary</Button>
				<Button disabled>Primary</Button>
				<Button>Primary</Button>
			</ButtonGroup>

			<ButtonGroup
				{...args}
				mode={args.mode}
				theme={'tertiary'}
				className="mt-m"
				onClick={onClickHandle}
				selected={selected}
			>
				<Button>Primary</Button>
				<Button iconBefore="edit">Primary</Button>
				<Button iconAfter="edit">Primary</Button>
				<Button aria-hidden="true" iconBefore="edit"></Button>
				<Button>Primary</Button>
				<Button>Primary</Button>
				<Button disabled>Primary</Button>
				<Button>Primary</Button>
			</ButtonGroup>

			<ButtonGroup
				{...args}
				mode={args.mode}
				theme="toggle"
				className="mt-m"
				onClick={onClickHandle}
				selected={selected}
			>
				<Button>Primary</Button>
				<Button iconBefore="edit">Primary</Button>
				<Button iconAfter="edit">Primary</Button>
				<Button aria-hidden="true" iconBefore="edit"></Button>
				<Button>Primary</Button>
				<Button>Primary</Button>
				<Button disabled>Primary</Button>
				<Button>Primary</Button>
			</ButtonGroup>
		</>
	);
};

export const Icon = (args: IPropTypes) => {
	const [selected, setSelected] = React.useState<any>([4]);

	const onClickHandle = (_event, index) => {
		clickControl(args, selected, index, setSelected);
	};
	return (
		<ButtonGroup {...args} mode={args.mode} onClick={onClickHandle} selected={selected}>
			<Button iconBefore="edit">Primary</Button>
			<Button iconAfter="edit">Primary</Button>
			<Button aria-hidden="true" iconBefore="edit"></Button>
		</ButtonGroup>
	);
};

export const Disabled = (args: IPropTypes) => {
	const [selected, setSelected] = React.useState<any>([4]);

	const onClickHandle = (_event, index) => {
		clickControl(args, selected, index, setSelected);
	};
	return (
		<ButtonGroup {...args} mode={args.mode} disabled onClick={onClickHandle} selected={selected}>
			<Button>Primary</Button>
			<Button iconBefore="edit">Primary</Button>
			<Button iconAfter="edit">Primary</Button>
			<Button aria-hidden="true" iconBefore="edit"></Button>
			<Button>Primary</Button>
			<Button>Primary</Button>
			<Button disabled>Primary</Button>
			<Button>Primary</Button>
		</ButtonGroup>
	);
};

export const Size = (args: IPropTypes) => {
	const [selected, setSelected] = React.useState<any>([4]);

	const onClickHandle = (_event, index) => {
		clickControl(args, selected, index, setSelected);
	};
	return (
		<>
			<ButtonGroup {...args} mode={args.mode} size="mini" onClick={onClickHandle} selected={selected}>
				<Button>Primary</Button>
				<Button iconBefore="edit">Primary</Button>
				<Button iconAfter="edit">Primary</Button>
				<Button aria-hidden="true" iconBefore="edit"></Button>
				<Button>Primary</Button>
				<Button>Primary</Button>
				<Button disabled>Primary</Button>
				<Button>Primary</Button>
			</ButtonGroup>

			<ButtonGroup
				{...args}
				mode={args.mode}
				size="compact"
				className="mt-m"
				onClick={onClickHandle}
				selected={selected}
			>
				<Button>Primary</Button>
				<Button iconBefore="edit">Primary</Button>
				<Button iconAfter="edit">Primary</Button>
				<Button aria-hidden="true" iconBefore="edit"></Button>
				<Button>Primary</Button>
				<Button>Primary</Button>
				<Button disabled>Primary</Button>
				<Button>Primary</Button>
			</ButtonGroup>

			<ButtonGroup
				{...args}
				ariaLabel="edit"
				mode={args.mode}
				size="large"
				className="mt-m"
				onClick={onClickHandle}
				selected={selected}
			>
				<Button>Primary</Button>
				<Button iconBefore="edit">Primary</Button>
				<Button iconAfter="edit">Primary</Button>
				<Button aria-hidden="true" iconBefore="edit"></Button>
				<Button>Primary</Button>
				<Button>Primary</Button>
				<Button disabled>Primary</Button>
				<Button>Primary</Button>
			</ButtonGroup>
		</>
	);
};

export const Radio = (args: IPropTypes) => {
	const [selected, setSelected] = React.useState<any>([4]);

	const onClickHandle = (_event, index) => {
		clickControl(args, selected, index, setSelected);
	};

	return (
		<ButtonGroup {...args} mode="radio" onClick={onClickHandle} selected={selected}>
			<Button>Primary</Button>
			<Button iconBefore="edit">Primary</Button>
			<Button iconAfter="edit">Primary</Button>
			<Button aria-hidden="true" iconBefore="edit"></Button>
			<Button>Primary</Button>
			<Button>Primary</Button>
			<Button disabled>Primary</Button>
			<Button>Primary</Button>
		</ButtonGroup>
	);
};

export const Checkbox = (args: IPropTypes) => {
	const [selected, setSelected] = React.useState<any>([0, 1]);

	const onClickHandle = (_event, index) => {
		clickControl(args, selected, index, setSelected);
	};
	return (
		<ButtonGroup {...args} mode="checkbox" onClick={onClickHandle} selected={selected}>
			<Button>Primary</Button>
			<Button iconBefore="edit">Primary</Button>
			<Button iconAfter="edit">Primary</Button>
			<Button aria-hidden="true" iconBefore="edit"></Button>
			<Button>Primary</Button>
			<Button>Primary</Button>
			<Button disabled>Primary</Button>
			<Button>Primary</Button>
		</ButtonGroup>
	);
};

export const Dropdown = (args: IPropTypes) => {
	const items = [
		{ label: 'deploy' },
		{ label: 'restart' },
		{ label: 'scale' },
		{ label: 'rollback' },
		{ label: 'abort' },
	];
	const Dropdown = (props: { children: React.ReactNode }) => {
		const [isOpen, setIsOpen] = React.useState(false);
		return (
			<Popover
				isOpen={isOpen}
				onClick={() => setIsOpen(s => !s)}
				content={<StatefulMenu items={items} onItemSelect={() => setIsOpen(false)} />}
			>
				<Button {...props} iconAfter="arrow_drop_down">
					{props.children}
				</Button>
			</Popover>
		);
	};
	return (
		<ButtonGroup theme="primary" {...args}>
			<ButtonGroup>
				<Button>First</Button>
				<Button shape="last">Second</Button>
				<Dropdown>Third</Dropdown>
			</ButtonGroup>
		</ButtonGroup>
	);
};

export const Playground = (args: IPropTypes) => {
	const [selected, setSelected] = React.useState<any>([4]);

	const onClickHandle = (_event, index) => {
		clickControl(args, selected, index, setSelected);
	};
	return (
		<ButtonGroup {...args} onClick={onClickHandle} selected={selected}>
			<Button>Primary</Button>
			<Button iconBefore="edit">Primary</Button>
			<Button iconAfter="edit">Primary</Button>
			<Button iconBefore="edit"></Button>
			<Button>Primary</Button>
			<Button>Primary</Button>
			<Button>Primary</Button>
			<StatefulTooltip content="Tooltip" showArrow>
				<span>
					<Button shape="square">Primary</Button>
				</span>
			</StatefulTooltip>
		</ButtonGroup>
	);
};
