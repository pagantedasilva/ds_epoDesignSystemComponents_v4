import React, { useEffect } from 'react';
import { ButtonGroup } from '../Button-group';
import { DropdownButton } from '../Dropdown-button';
//import { useFocusManager } from '../../Lib/FocusManager'; TODO: NOT WORKING
import { FocusScope, useFocusManager } from '@react-aria/focus'; // TODO: MAKE INTERNAL
import { Button } from '../Button';

export interface IPropTypes {
	theme?: 'primary' | 'secondary' | 'tertiary' | 'toggle' | 'tertiary-phantom' | 'toggle-phantom';
	labeledBy?: 'icon' | 'label' | 'icon-label';
	size?: 'default' | 'large' | 'compact' | 'mini';
	labelFromOptions?: boolean;
	toogleActionButton?: boolean;
	label?: string;
	icon?: string;
	onItemSelect?: (item: any) => void;
	onClickActionButton?: (selected: boolean) => void;
	items: { label?: string; icon?: string | boolean }[];
	//template: 'StaticButton' | 'ChangingButton' | 'ChangingButtonFromOption' | 'ChangingButtonToggle';
}

export const ToolbarButton = (props: any) => {
/* 	let focusManager = useFocusManager();

	const onKeyDown = (e: { key: any }) => {
		switch (e.key) {
			case 'ArrowRight':
				focusManager && focusManager.focusNext({ wrap: false });
				break;
			case 'ArrowLeft':
				focusManager && focusManager.focusPrevious({ wrap: false });
				break;
		}
	}; */

	return <Button {...props} tabIndex={0}/*  onKeyDown={onKeyDown} */ />;
};

export const ToolbarDropdownButton = (props: any) => {
/* 	let focusManager = useFocusManager();

	const onKeyDown = (e: { key: any }) => {
		switch (e.key) {
			case 'ArrowRight':
				focusManager && focusManager.focusNext({ wrap: false });
				break;
			case 'ArrowLeft':
				focusManager && focusManager.focusPrevious({ wrap: false });
				break;
			case 'ArrowDown':
				const button = document.getElementById('dropdownButton');
				button?.click();
				break;
		}
	};
 */
	return <DropdownButton {...props} tabIndex={0} id="dropdownButton" /* onKeyDown={onKeyDown} */ />;
};

export const SplitButton = React.forwardRef((props: IPropTypes, ref: any) => {
	const {
		labeledBy = 'label',
		label,
		icon,
		size,
		theme = 'primary',
		labelFromOptions = false,
		toogleActionButton = false,
		onItemSelect,
		onClickActionButton,
		items,
		...rest
	} = props;

	const [buttonLabel, setButtonLabel] = React.useState<{ label?: string; icon?: string | boolean }>({});
	const [selected, setSelected] = React.useState(false);

	const buttonsGap =
		theme === 'tertiary' || theme === 'toggle' ? { marginLeft: '-0.3rem' } : { marginLeft: '0.2rem' };

	useEffect(() => {
		if (labeledBy) {
			setButtonLabel(props?.items[0] || {});
		}
	}, []);

	const _iconB:{ iconBefore?: string | boolean } =
		labeledBy === 'icon' || labeledBy === 'icon-label' ? { iconBefore: (!icon && buttonLabel.icon) || icon } : {};

	const _label =
		labeledBy === 'label' || labeledBy === 'icon-label' ? (!label && buttonLabel.label) || label : undefined;

	return (
		<ButtonGroup {...rest} aria-label="button-group" ref={ref} className="mr-xs" theme={theme} size={size}>
			{/* <FocusScope> */}
			<Button
				onClick={() => {
					toogleActionButton && setSelected(!selected);
					onClickActionButton && onClickActionButton(selected);
				}}
				isSelected={selected}
				shape="first"
				{..._iconB}
				text={_label}
			/>
			<DropdownButton
				//style={{ ...buttonsGap }}
				shape="last"
				styleListContainer={{
					width: '110px',
				}}
				popoverPlacement={'bottomRight'}
				icon={null as any}
				onItemSelect={({ item }: any) => {
					labelFromOptions && setButtonLabel(item);
					onItemSelect && onItemSelect(item);
				}}
				items={items as any}
			/>
			{/* </FocusScope> */}
		</ButtonGroup>
	);
});
