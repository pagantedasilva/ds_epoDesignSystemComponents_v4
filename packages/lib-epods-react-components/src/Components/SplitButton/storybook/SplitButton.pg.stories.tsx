import React from 'react';

import {
	TemplateExamples,
	StaticButton,
	ChangingButton,
	ChangingButtonFromOption,
	ChangingButtonToggle,
} from './SplitButtonDoc';

import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

export default {
	title: 'Drupal/Basics/Split-button',
	component: TemplateExamples,
	argTypes: {
		theme: {
			table: { category: 'Non-properties' },
			options: ['primary', 'secondary', 'tertiary', 'toggle'],
		},
		template: {
			table: { category: 'Non-properties' },
			options: [
				'Static button',
				'Changing label in button',
				'Changing label in button from option',
				'Toggle button',
			],
			defaultValue: 'Static button',
			description: 'Select a pattern',
		},
	},
	parameters: {
		docs: {
			source: {
				type: 'code', // It shows all code of story not only the button definition
				code: `const ToolbarButton = (props: any) => {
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
				button?.click();
				break;
		}
	};

	return <DropdownButton {...props} tabIndex={0} id="dropdownButton" onKeyDown={onKeyDown} />;
};

export const StaticButton = (args: any) => {
	const myRef = React.createRef<any>();
	const buttonsGap =
		args.theme === 'tertiary' || args.theme === 'toggle' ? { marginLeft: '-0.1rem' } : { marginLeft: '0.1rem' }; 

	return (
		<ButtonGroup id="id-group" aria-label="button-group" root-ref={myRef} className="mr-xs" {...args}>
			<FocusScope>
				<ToolbarButton shape="first" theme={args.theme}>
					Publish
				</ToolbarButton>
				<ToolbarDropdownButton
					style={{ ...buttonsGap }}
					shape="last"
					theme={args.theme}
					styleListContainer={{
						width: '110px',
					}}
					popoverPlacement={'bottomRight'}
					icon={null}
					onItemSelect={(item: any) => console.log('selected item', item)}
					items={[{ label: 'Send' }, { label: 'Preview' }, { label: 'Save' }]}
				/>
			</FocusScope>
		</ButtonGroup>
	);
};

export const ChangingButton = (args: any) => {
	const myRef = React.createRef<any>();
	const [published, setPublished] = React.useState(false);
	const buttonsGap =
		args.theme === 'tertiary' || args.theme === 'toggle' ? { marginLeft: '-0.1rem' } : { marginLeft: '0.1rem' }; 

	return (
		<ButtonGroup id="id-group" aria-label="asdf" root-ref={myRef} className="mr-xs" {...args}>
			<FocusScope>
				<ToolbarButton
					shape="first"
					theme={args.theme}
					overrides={{ BaseButton: { style: { width: '110px' } } }}
					onClick={() => setPublished(!published)}
				>
					{published ? 'Publish' : 'Unpublish'}
				</ToolbarButton>
				<ToolbarDropdownButton
					style={{ ...buttonsGap }}
					forceShape="last"
					theme={args.theme}
					styleListContainer={{
						width: '150px',
					}}
					popoverPlacement={'bottomRight'}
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

export const ChangingButtonFromOption = (args: any) => {
	const [buttonLabel, setButtonLabel] = React.useState<string>('Publish');
	const myRef = React.createRef<any>();
	const buttonsGap =
		args.theme === 'tertiary' || args.theme === 'toggle' ? { marginLeft: '-0.1rem' } : { marginLeft: '0.1rem' }; 

	return (
		<ButtonGroup id="id-group" aria-label="asdf" root-ref={myRef} className="mr-xs" {...args}>
			<FocusScope>
				<ToolbarButton
					shape="first"
					theme={args.theme}
					overrides={{ BaseButton: { style: { width: '80px' } } }}
				>
					{buttonLabel}
				</ToolbarButton>
				<ToolbarDropdownButton
					style={{ ...buttonsGap }}
					forceShape="last"
					theme={args.theme}
					styleListContainer={{
						width: '118px',
					}}
					popoverPlacement={'bottomRight'}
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

export const ChangingButtonToggle = (args: any) => {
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

	const buttonsGap =
		args.theme === 'tertiary' || args.theme === 'toggle' ? { marginLeft: '-0.1rem' } : { marginLeft: '0.1rem' }; 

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
					theme={args.theme}
					overrides={{
						BaseButton: {
							style: { width: '110px' },
						},
					}}
					onClick={() => setPublished(!published)}
					isSelected={published}
				>
					Published
				</ToolbarButton>
				<ToolbarDropdownButton
					style={{ ...buttonsGap }}
					theme={args.theme}
					forceShape="last"
					styleListContainer={{
						width: '150px',
					}}
					popoverPlacement={'bottomRight'}
					icon={null}
					onItemSelect={({ item }: any) => {
						console.log('selected item', item);
					}}
					items={[{ label: 'Send' }, { label: 'Preview' }, { label: 'Save' }]}
				/>
			</FocusScope>
		</ButtonGroup>
	);
};`,
			},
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

export const PlaygroundLite = ({ template = 'Static button' as any, theme = 'primary' as any }) => {

	return (
		<div className="p-m pb-xl mb-xl">
			{template == 'Static button' && <StaticButton theme={theme} />}
			{template == 'Changing label in button' && <ChangingButton theme={theme} />}
			{template == 'Changing label in button from option' && <ChangingButtonFromOption theme={theme} />}
			{template == 'Toggle button' && <ChangingButtonToggle theme={theme} />}
		</div>
	);
};
