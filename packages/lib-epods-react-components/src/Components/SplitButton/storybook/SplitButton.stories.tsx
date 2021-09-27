import React from 'react';

import { DocButtonGroup as ButtonGroup, IPropTypes } from '../../Button-group/storybook/ButtonGroupDoc';
import { Button } from '../../Button';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { useFocusManager } from '@react-aria/focus';
import { DropdownButton } from '../../DropdownButton';
import { PLACEMENT } from 'baseui/popover';

export default {
	title: 'Basics/SplitButton',
	component: ButtonGroup,
	argTypes: {
		theme: { table: { category: 'Theming and layout' } },
		disabled: { table: { category: 'Theming and layout' } },
		overrides: { table: { disable: true } },
		...getStorybookBaseTableConfig,
		shape: { table: { disable: true } },
		size: { table: { disable: true } },
		children: { table: { disable: true } },
		mode: { table: { disable: true } },
		selected: { table: { disable: true } },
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

export const StaticButton = (args: IPropTypes) => {
	const myRef = React.createRef<any>();

	return (
		<ButtonGroup id="id-group" aria-label="button-group" root-ref={myRef} className="mr-xs" {...args}>
			<Button shape="first">Publish</Button>
			<DropdownButton
				styleListContainer={{
					width: '110px',
				}}
				popoverPlacement={PLACEMENT.bottomRight}
				icon={null}
				onItemSelect={(item: any) => console.log('selected item', item)}
				items={[{ label: 'Send' }, { label: 'Preview' }, { label: 'Save' }]}
			/>
		</ButtonGroup>
	);
};

export const ChangingButton = (args: IPropTypes) => {
	const myRef = React.createRef<any>();
	const [published, setPublished] = React.useState(false);

	return (
		<ButtonGroup id="id-group" aria-label="asdf" root-ref={myRef} className="mr-xs" {...args}>
			<Button overrides={{ BaseButton: { style: { width: '110px' } } }} onClick={() => setPublished(!published)}>
				{published ? 'Publish' : 'Unpublish'}
			</Button>
			<DropdownButton
				styleListContainer={{
					width: '150px',
				}}
				popoverPlacement={PLACEMENT.bottomRight}
				icon={null}
				onItemSelect={({ item }: any) => {
					console.log('selected item', item);
				}}
				items={[{ label: 'Send' }, { label: 'Preview' }, { label: 'Save' }]}
			/>
		</ButtonGroup>
	);
};

export const ChangingButtonFromOption = (args: IPropTypes) => {
	const [buttonLabel, setButtonLabel] = React.useState<string>('Publish');
	const myRef = React.createRef<any>();

	return (
		<ButtonGroup id="id-group" aria-label="asdf" root-ref={myRef} className="mr-xs" {...args}>
			<Button overrides={{ BaseButton: { style: { width: '80px' } } }}>{buttonLabel}</Button>
			<DropdownButton
				styleListContainer={{
					width: '118px',
				}}
				popoverPlacement={PLACEMENT.bottomRight}
				icon={null}
				onItemSelect={({ item }: any) => {
					console.log('selected item', item);
					setButtonLabel(item.label);
				}}
				items={[{ label: 'Send' }, { label: 'Preview' }, { label: 'Save' }]}
			/>
		</ButtonGroup>
	);
};

export const ChangingButtonToggle = (args: IPropTypes) => {
	const [selected, setSelected] = React.useState<any>([]);
	const myRef = React.createRef<any>();
	const [published, setPublished] = React.useState(false);
	const onClickHandle = (_event: MouseEvent, index: number) => {
		if (index === undefined) return;

		if (selected.length === 1) {
			setSelected([]);
			return;
		}
		setSelected([index]);
	};

	function ToolbarButton(props: any) {
		let focusManager = useFocusManager();
		let onKeyDown = (e: { key: any }) => {
			switch (e.key) {
				case 'ArrowRight':
					focusManager.focusNext({ wrap: true });
					break;
				case 'ArrowLeft':
					focusManager.focusPrevious({ wrap: true });
					break;
			}
		};

		return <Button onKeyDown={onKeyDown} {...props} />;
	}

	return (
		<ButtonGroup
			id="id-group"
			aria-label="asdf"
			root-ref={myRef}
			className="mr-xs"
			onClick={onClickHandle}
			selected={selected}
			theme="toggle"
			{...args}
		>
			<ToolbarButton
				overrides={{ BaseButton: { style: { width: '110px' } } }}
				onClick={() => setPublished(!published)}
				isSelected={published}
			>
				Published
			</ToolbarButton>
			<DropdownButton
				styleListContainer={{
					width: '150px',
				}}
				theme="toggle"
				popoverPlacement={PLACEMENT.bottomRight}
				icon={null}
				onItemSelect={({ item }: any) => {
					console.log('selected item', item);
				}}
				items={[{ label: 'Send' }, { label: 'Preview' }, { label: 'Save' }]}
			/>
		</ButtonGroup>
	);
};
