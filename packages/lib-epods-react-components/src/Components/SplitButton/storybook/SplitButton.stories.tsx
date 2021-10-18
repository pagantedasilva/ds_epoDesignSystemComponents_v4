import React from 'react';

import { IPropTypes } from '../../Button-group/storybook/ButtonGroupDoc';
import { Button } from '../../Button';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { FocusScope, useFocusManager } from '@react-aria/focus';
import { ButtonGroup } from '../../Button-group';
import { DropdownButton } from '../../Dropdown-button';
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

const ToolbarButton = (props: any) => {
	const focusManager = useFocusManager();
	const onKeyDown = (e: { key: any }) => {
		switch (e.key) {
			case 'ArrowRight':
				focusManager.focusNext({ wrap: false });
				break;
			case 'ArrowLeft':
				focusManager.focusPrevious({ wrap: false });
				break;
		}
	};

	return <Button {...props} tabIndex={0} onKeyDown={onKeyDown} />;
};

const ToolbarDropdownButton = (props: any) => {
	const focusManager = useFocusManager();
	const onKeyDown = (e: { key: any }) => {
		switch (e.key) {
			case 'ArrowRight':
				focusManager.focusNext({ wrap: false });
				break;
			case 'ArrowLeft':
				focusManager.focusPrevious({ wrap: false });
				break;
			case 'ArrowDown':
				const button = document.getElementById('dropdownButton');
				button.click();
				break;
		}
	};

	return <DropdownButton {...props} tabIndex={0} id="dropdownButton" onKeyDown={onKeyDown} />;
};

export const StaticButton = (args: IPropTypes) => {
	const myRef = React.createRef<any>();

	return (
		<ButtonGroup id="id-group" aria-label="button-group" root-ref={myRef} className="mr-xs" {...args}>
			<FocusScope>
				<ToolbarButton shape="first">Publish</ToolbarButton>
				<ToolbarDropdownButton
					style={{ marginLeft: '0.1rem' }}
					shape="last"
					styleListContainer={{
						width: '110px',
					}}
					popoverPlacement={PLACEMENT.bottomRight}
					icon={null}
					onItemSelect={(item: any) => console.log('selected item', item)}
					items={[{ label: 'Send' }, { label: 'Preview' }, { label: 'Save' }]}
				/>
			</FocusScope>
		</ButtonGroup>
	);
};

export const ChangingButton = (args: IPropTypes) => {
	const myRef = React.createRef<any>();
	const [published, setPublished] = React.useState(false);

	return (
		<ButtonGroup id="id-group" aria-label="asdf" root-ref={myRef} className="mr-xs" {...args}>
			<FocusScope>
				<ToolbarButton
					shape="first"
					overrides={{ BaseButton: { style: { width: '110px' } } }}
					onClick={() => setPublished(!published)}
				>
					{published ? 'Publish' : 'Unpublish'}
				</ToolbarButton>
				<ToolbarDropdownButton
					style={{ marginLeft: '0.1rem' }}
					forceShape="last"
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
			</FocusScope>
		</ButtonGroup>
	);
};

export const ChangingButtonFromOption = (args: IPropTypes) => {
	const [buttonLabel, setButtonLabel] = React.useState<string>('Publish');
	const myRef = React.createRef<any>();

	return (
		<ButtonGroup id="id-group" aria-label="asdf" root-ref={myRef} className="mr-xs" {...args}>
			<FocusScope>
				<ToolbarButton shape="first" overrides={{ BaseButton: { style: { width: '80px' } } }}>
					{buttonLabel}
				</ToolbarButton>
				<ToolbarDropdownButton
					style={{ marginLeft: '0.1rem' }}
					forceShape="last"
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
			</FocusScope>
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

	return (
		<ButtonGroup
			id="id-group"
			aria-label="Split button"
			root-ref={myRef}
			className="mr-xs"
			onClick={onClickHandle}
			selected={selected}
			{...args}
		>
			<FocusScope>
				<ToolbarButton
					shape="first"
					overrides={{ BaseButton: { style: { width: '110px' } } }}
					onClick={() => setPublished(!published)}
					isSelected={published}
					theme="toggle"
				>
					Published
				</ToolbarButton>
				<ToolbarDropdownButton
					style={{ marginLeft: '-0.1rem' }}
					forceShape="last"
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
			</FocusScope>
		</ButtonGroup>
	);
};
