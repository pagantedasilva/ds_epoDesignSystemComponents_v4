import React from 'react';

import { DocButtonGroup as ButtonGroup, IPropTypes } from './ButtonGroupDoc';
import { Button } from '../../Button';
import { Tooltip } from '../../Tooltip';
import { Popover } from '../../Popover';
import { StatefulMenu } from 'baseui/menu';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { ButtonGroup as _ButtonGroup } from '../';
import { useFocusManager } from '@react-aria/focus';
import { Textarea } from '../../Textarea';
import { useStyletron } from '../../../Themes';
import { IDummyProps } from '../../Button/types';
import { GridDecorator } from '../../../Utilities/hoc/GridDecorator';
import { FormControl } from '../../Form-control';

export default {
	title: 'Basics/ButtonGroup',
	component: ButtonGroup,
	argTypes: {
		theme: { table: { category: 'Theming and layout' } },
		disabled: { table: { category: 'Theming and layout' } },
		shape: { table: { category: 'Theming and layout', disable: true } },
		size: { table: { category: 'Theming and layout', disable: true } },
		children: { table: { category: 'Content' } },
		mode: { table: { category: 'Control' } },
		selected: { table: { category: 'Control' } },
		onClick: { table: { category: 'Events' } },
		ariaLabel: { table: { disable: true } },
		id: { table: { category: 'Root item properties' } },
		...getStorybookBaseTableConfig,
	},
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

const clickControl = (args: IDummyProps, selected: number[], index: number, setSelected: any) => {
	// TODO: check for setSelected type, should not be any
	if (index >= -1) {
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

export const Base = (args: IPropTypes) => {
	const [_selected, setSelected] = React.useState<any>([4]);
	const myRef = React.createRef<any>();

	const onClickHandle = (_event: MouseEvent, index: number) => {
		clickControl(args, _selected, index, setSelected);
	};

	const { selected, onClick, ...rest } = args

	return (
		<ButtonGroup
			id="id-group"
			aria-label="asdf"
			root-ref={myRef}
			className="mr-xs"
			onClick={onClickHandle}
			selected={_selected}
			{...rest}
		>
			<Button>Primary</Button>
			<Button iconBefore="edit">Primary</Button>
			<Button iconAfter="edit">Primary</Button>
			<Tooltip content="Edit your profile">
				<span>
					<Button iconBefore="edit" aria-label="Edit"></Button>
				</span>
			</Tooltip>
			<Button>Primary</Button>
			<Button>Primary</Button>
			<Button disabled>Primary</Button>
			<Button>Primary</Button>
		</ButtonGroup>
	);
};

export const Variants = (args: IPropTypes) => {
	const [selected, setSelected] = React.useState<any>([4]);

	const onClickHandle = (_event: MouseEvent, index: number) => {
		clickControl(args, selected, index, setSelected);
	};
	return (
		<>
			<ButtonGroup {...args} mode={args.mode} theme="primary" onClick={onClickHandle} selected={selected}>
				<Button>Primary</Button>
				<Button iconBefore="edit">Primary</Button>
				<Button iconAfter="edit">Primary</Button>
				<Tooltip content="Edit your profile">
					<span>
						<Button iconBefore="edit" aria-label="Edit"></Button>
					</span>
				</Tooltip>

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
				<Button>Secondary</Button>
				<Button iconBefore="edit">Secondary</Button>
				<Button iconAfter="edit">Secondary</Button>
				<Tooltip content="Edit your profile">
					<span>
						<Button iconBefore="edit" aria-label="Edit"></Button>
					</span>
				</Tooltip>
				<Button>Secondary</Button>
				<Button>Secondary</Button>
				<Button disabled>Secondary</Button>
				<Button>Secondary</Button>
			</ButtonGroup>

			<ButtonGroup
				{...args}
				mode={args.mode}
				theme={'tertiary'}
				className="mt-m"
				onClick={onClickHandle}
				selected={selected}
			>
				<Button>Tertiary</Button>
				<Button iconBefore="edit">Tertiary</Button>
				<Button iconAfter="edit">Tertiary</Button>
				<Tooltip content="Edit your profile">
					<span>
						<Button iconBefore="edit" aria-label="Edit"></Button>
					</span>
				</Tooltip>
				<Button>Tertiary</Button>
				<Button>Tertiary</Button>
				<Button disabled>Tertiary</Button>
				<Button>Tertiary</Button>
			</ButtonGroup>

			<ButtonGroup
				{...args}
				mode={args.mode}
				theme="toggle"
				className="mt-m"
				onClick={onClickHandle}
				selected={selected}
			>
				<Button>Toggle</Button>
				<Button iconBefore="edit">Toggle</Button>
				<Button iconAfter="edit">Toggle</Button>
				<Tooltip content="Edit your profile">
					<span>
						<Button iconBefore="edit" aria-label="Edit"></Button>
					</span>
				</Tooltip>
				<Button>Toggle</Button>
				<Button>Toggle</Button>
				<Button disabled>Toggle</Button>
				<Button>Toggle</Button>
			</ButtonGroup>
		</>
	);
};

export const Icon = (args: IPropTypes) => {
	const [selected, setSelected] = React.useState<any>([4]);

	const onClickHandle = (_event: MouseEvent, index: number) => {
		clickControl(args, selected, index, setSelected);
	};
	return (
		<ButtonGroup {...args} mode={args.mode} onClick={onClickHandle} selected={selected}>
			<Button iconBefore="edit">Primary</Button>
			<Button iconAfter="edit">Primary</Button>
			<Tooltip content="Edit your profile">
				<span>
					<Button iconBefore="edit" aria-label="Edit"></Button>
				</span>
			</Tooltip>
		</ButtonGroup>
	);
};

export const Disabled = (args: IPropTypes) => {
	const [selected, setSelected] = React.useState<any>([4]);

	const onClickHandle = (_event: MouseEvent, index: number) => {
		clickControl(args, selected, index, setSelected);
	};
	return (
		<ButtonGroup {...args} mode={args.mode} disabled onClick={onClickHandle} selected={selected}>
			<Button>Disabled</Button>
			<Button iconBefore="edit">Disabled</Button>
			<Button iconAfter="edit">Disabled</Button>
			<Tooltip content="Edit your profile">
				<span>
					<Button iconBefore="edit" aria-label="Edit"></Button>
				</span>
			</Tooltip>
			<Button>Disabled</Button>
			<Button>Disabled</Button>
			<Button disabled>Disabled</Button>
			<Button>Disabled</Button>
		</ButtonGroup>
	);
};

export const Tooltips = (args: IPropTypes) => {
	return (
		<ButtonGroup theme="toggle">
			<Tooltip content={'Align Left'} placement="bottomLeft">
				<span>
					<Button iconBefore="format_align_left" aria-label="Align Left" />
				</span>
			</Tooltip>
			<Tooltip content={'Align Center'} placement="bottom">
				<span>
					<Button iconBefore="format_align_center" aria-label="Align Center" />
				</span>
			</Tooltip>
			<Tooltip content={'Align Right'} placement="bottomRight">
				<span>
					<Button iconBefore="format_align_right" aria-label="Align Right" />
				</span>
			</Tooltip>
		</ButtonGroup>
	);
};
export const Size = (args: IPropTypes) => {
	const [selected, setSelected] = React.useState<any>([4]);

	const onClickHandle = (_event: MouseEvent, index: number) => {
		clickControl(args, selected, index, setSelected);
	};
	return (
		<>
			<ButtonGroup {...args} mode={args.mode} size="mini" onClick={onClickHandle} selected={selected}>
				<Button>Default</Button>
				<Button iconBefore="edit">Default</Button>
				<Button iconAfter="edit">Default</Button>
				<Tooltip content="Edit your profile">
					<span>
						<Button iconBefore="edit" aria-label="Edit"></Button>
					</span>
				</Tooltip>
				<Button>Default</Button>
				<Button>Default</Button>
				<Button disabled>Default</Button>
				<Button>Default</Button>
			</ButtonGroup>

			<ButtonGroup {...args} mode={args.mode} size="compact" onClick={onClickHandle} selected={selected}>
				<Button>Compact</Button>
				<Button iconBefore="edit">Compact</Button>
				<Button iconAfter="edit">Compact</Button>
				<Tooltip content="Edit your profile">
					<span>
						<Button iconBefore="edit" aria-label="Edit"></Button>
					</span>
				</Tooltip>
				<Button>Compact</Button>
				<Button>Compact</Button>
				<Button disabled>Compact</Button>
				<Button>Compact</Button>
			</ButtonGroup>

			<ButtonGroup {...args} mode={args.mode} size="large" onClick={onClickHandle} selected={selected}>
				<Button>Large</Button>
				<Button iconBefore="edit">Large</Button>
				<Button iconAfter="edit">Large</Button>
				<Tooltip content="Edit your profile">
					<span>
						<Button iconBefore="edit" aria-label="Edit"></Button>
					</span>
				</Tooltip>
				<Button>Large</Button>
				<Button>Large</Button>
				<Button disabled>Large</Button>
				<Button>Large</Button>
			</ButtonGroup>
		</>
	);
};
Size.decorators = [GridDecorator(1)];

export const Radio = (args: IPropTypes) => {
	const [selected, setSelected] = React.useState<any>([4]);

	const onClickHandle = (_event: MouseEvent, index: number) => {
		clickControl(args, selected, index, setSelected);
	};

	return (
		<ButtonGroup {...args} mode={args.mode} onClick={onClickHandle} selected={selected}>
			<Button>Radio</Button>
			<Button iconBefore="edit">Radio</Button>
			<Button iconAfter="edit">Radio</Button>
			<Tooltip content="Edit your profile">
				<span>
					<Button iconBefore="edit" aria-label="Edit"></Button>
				</span>
			</Tooltip>
			<Button>Radio</Button>
			<Button>Radio</Button>
			<Button disabled>Radio</Button>
			<Button>Radio</Button>
		</ButtonGroup>
	);
};

export const Checkbox = (args: IPropTypes) => {
	!args.mode && (args = { ...args, mode: 'checkbox' });

	const [selected, setSelected] = React.useState<any>([0]);

	const onClickHandle = (_event: MouseEvent, index: number) => {
		clickControl(args, selected, index, setSelected);
	};
	return (
		<ButtonGroup {...args} mode={args.mode} onClick={onClickHandle} selected={selected}>
			<Button>Checkbox</Button>
			<Button iconBefore="edit">Checkbox</Button>
			<Button iconAfter="edit">Checkbox</Button>
			<Tooltip content="Edit your profile">
				<span>
					<Button iconBefore="edit" aria-label="Edit"></Button>
				</span>
			</Tooltip>
			<Button>Checkbox</Button>
			<Button>Checkbox</Button>
			<Button disabled>Checkbox</Button>
			<Button>Checkbox</Button>
		</ButtonGroup>
	);
};

export const Dropdown = (args: IPropTypes) => {
	const [selected, setSelected] = React.useState<any>([]);
	const onClickHandle = (_event: MouseEvent, index: number) => {
		clickControl(args, selected, index, setSelected);
	};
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
		<ButtonGroup {...args} onClick={onClickHandle} selected={selected}>
			<Button>Primary</Button>
			<Button>Primary</Button>
			<Dropdown>Primary</Dropdown>
		</ButtonGroup>
	);
};

export const Playground = (args: IPropTypes) => {
	const [selected, setSelected] = React.useState<any>([4]);

	const onClickHandle = (_event: MouseEvent, index: number) => {
		clickControl(args, selected, index, setSelected);
	};
	return (
		<ButtonGroup {...args} onClick={onClickHandle} selected={selected}>
			<Button>Primary</Button>
			<Button iconBefore="edit">Primary</Button>
			<Button iconAfter="edit">Primary</Button>
			<Tooltip content="Edit your profile">
				<span>
					<Button iconBefore="edit" aria-label="Edit"></Button>
				</span>
			</Tooltip>
			<Button>Primary</Button>
			<Button>Primary</Button>
			<Button>Primary</Button>
			<Tooltip content="Tooltip" showArrow>
				<span>
					<Button shape="square">Primary</Button>
				</span>
			</Tooltip>
		</ButtonGroup>
	);
};

export const RefOverrides = () => {
	const myRef = React.createRef();
	const [value, setValue] = React.useState('');
	const [css, theme] = useStyletron();

	const f = function(k: any, v: any) {
		return k && v && typeof v !== 'number' ? '' + v : v;
	};

	return (
		<div>
			<>
				<_ButtonGroup
					ref={myRef}
					overrides={{
						Root: {
							style: {
								columnGap: '1rem',
							},
						},
					}}
				>
					<Button>Option 1</Button>
					<Button>Option 2</Button>
				</_ButtonGroup>
			</>
			<div className="m-xl p-l border rounded">
				<Button className="mb-l" disabled>
					Press to get the REF
				</Button>
				<FormControl label="Ref result">
					<Textarea
						id="ref"
						readOnly
						value={'NOT AVAILABLE'}
						className={`mb-l ${css({ minHeight: '20rem' })}`}
					></Textarea>
				</FormControl>
				<FormControl label="Override">
					<Textarea
						id="override"
						readOnly
						className={css({ minHeight: '30rem' })}
						value={JSON.stringify(
							{
								Root: {
									style: {
										columnGap: '1rem',
									},
								},
							},
							null,
							4,
						)}
					></Textarea>
				</FormControl>
			</div>
		</div>
	);
};
