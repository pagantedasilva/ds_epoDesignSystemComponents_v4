import React, { FC } from 'react';
import { ButtonGroup } from '../../Button-group';
import { DropdownButton } from '../../Dropdown-button';
//import { useFocusManager } from '../../Lib/FocusManager'; TODO: NOT WORKING
import { FocusScope, useFocusManager } from '@react-aria/focus';  // TODO: MAKE INTERNAL
import { Button } from '../../Button';

export interface IPropTypes {
	theme: 'primary' | 'secondary' | 'tertiary' | 'toggle' | 'tertiary-phantom' | 'toggle-phantom';
	template: 'StaticButton' | 'ChangingButton' | 'ChangingButtonFromOption' | 'ChangingButtonToggle';
}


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
		<ButtonGroup {...args} id="id-group" aria-label="button-group" root-ref={myRef} className="mr-xs">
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
		<ButtonGroup {...args} id="id-group" aria-label="asdf" root-ref={myRef} className="mr-xs">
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
		<ButtonGroup {...args} id="id-group" aria-label="asdf" root-ref={myRef} className="mr-xs">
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
			{...args}
			id="id-group"
			aria-label="Split button"
			root-ref={myRef}
			className="mr-xs"
			onClick={onClickHandle}
			selected={selected}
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
};

export const TemplateExamples: FC<IPropTypes> = props => {
	return (
		<div className="p-m">
			{props.template == 'StaticButton' && <StaticButton theme={props.theme} />}
			{props.template == 'ChangingButton' && <ChangingButton theme={props.theme} />}
			{props.template == 'ChangingButtonFromOption' && <ChangingButtonFromOption theme={props.theme} />}
			{props.template == 'ChangingButtonToggle' && <ChangingButtonToggle theme={props.theme} />}
		</div>
	);
};

export default React.memo(TemplateExamples);
