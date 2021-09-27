import React, { FC } from 'react';
import { ButtonGroup } from '../../Button-group';
import { DropdownButton } from '../../DropdownButton';
import { useFocusManager } from '../../../Lib/FocusManager';
import { Button } from '../../Button';

export interface IPropTypes {
	theme?: 'primary' | 'secondary' | 'tertiary' | 'toggle' | 'tertiary-phantom' | 'toggle-phantom';
	template?: 'StaticButton' | 'ChangingButton' | 'ChangingButtonFromOption' | 'ChangingButtonToggle';
}


export const StaticButton = (args: any) => {
	const myRef = React.createRef<any>();

	return (
		<ButtonGroup id="id-group" aria-label="button-group" root-ref={myRef} className="mr-xs"
			theme={args.theme} {...args}>
			<Button>Publish</Button>
			<DropdownButton
				icon={undefined}
				styleListContainer={{
					width: '110px',
				}}
				theme={args.theme}
				popoverPlacement={'bottomRight'}
				onItemSelect={(item: any) => console.log('selected item', item)}
				items={[{ label: 'Send' }, { label: 'Preview' }, { label: 'Save' }]}
			/>
		</ButtonGroup>
	);
};

export const ChangingButton = (args: any) => {
	const myRef = React.createRef<any>();
	const [published, setPublished] = React.useState(false);

	return (
		<ButtonGroup id="id-group" aria-label="asdf" root-ref={myRef} className="mr-xs"
			theme={args.theme} {...args}>
			<Button overrides={{ BaseButton: { style: { width: '110px' } } }} onClick={() => setPublished(!published)}>
				{published ? 'Publish' : 'Unpublish'}
			</Button>
			<DropdownButton
				icon={undefined}
				styleListContainer={{
					width: '150px',
				}}
				theme={args.theme}
				popoverPlacement={'bottomRight'}
				onItemSelect={({ item }: any) => {
					console.log('selected item', item);
				}}
				items={[{ label: 'Send' }, { label: 'Preview' }, { label: 'Save' }]}
			/>
		</ButtonGroup>
	);
};

export const ChangingButtonFromOption = (args: any) => {
	const [buttonLabel, setButtonLabel] = React.useState<string>('Publish');
	const myRef = React.createRef<any>();

	return (
		<ButtonGroup id="id-group" aria-label="asdf" root-ref={myRef} className="mr-xs" {...args}
			theme={args.theme}>
			<Button overrides={{ BaseButton: { style: { width: '80px' } } }}>{buttonLabel}</Button>
			<DropdownButton
				icon={undefined}
				styleListContainer={{
					width: '118px',
				}}
				popoverPlacement={'bottomRight'}
				theme={args.theme} s
				onItemSelect={({ item }: any) => {
					console.log('selected item', item);
					setButtonLabel(item.label);
				}}
				items={[{ label: 'Send' }, { label: 'Preview' }, { label: 'Save' }]}
			/>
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
			theme={args.theme}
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
				icon={undefined}
				styleListContainer={{
					width: '150px',
				}}
				theme={args.theme}
				popoverPlacement={'bottomRight'}
				onItemSelect={({ item }: any) => {
					console.log('selected item', item);
				}}
				items={[{ label: 'Send' }, { label: 'Preview' }, { label: 'Save' }]}
			/>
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
