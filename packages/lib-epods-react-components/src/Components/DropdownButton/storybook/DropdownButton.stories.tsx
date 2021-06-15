import * as React from 'react';

import { DropdownButton } from '../';
import { useStyletron } from "../../../Themes";
import { TItem } from "../../List/types";

export default {
	title: 'Information/DropdownButton',
	component: DropdownButton,
	argTypes: {},
	parameters: {
		docs: {
			source: {
				// type: 'code' // It shows all code of story not only the button definition
			},
			description: {
				component: '',
			},
		},
	},
};

export const PrimaryBasic = () => {
	return (
		<DropdownButton
			styleListContainer={{
				width: '300px'
			}}
			onItemSelect={(item: any) => console.log('selected item', item)}
			items={[{ label: 'Item One' },
				{ label: 'Item Two' },
				{ label: 'Item Three' },
				{ label: 'Item Four' },
			]}
		/>
	);
};

export const SecondaryThemeWithIcons = () => {
	return (
		<DropdownButton
			theme="secondary"
			styleListContainer={{
				width: '300px'
			}}
			onItemSelect={(item: any) => console.log('selected item', item)}
			items={[{ label: 'Item One', icon: "create" },
				{ label: 'Item Two', icon: 'search' },
				{ label: 'Item Three', icon: 'home' },
				{ label: 'Item Four', icon: 'create' },
			]}
		/>
	);
};

export const TertiaryThemeWithCheckboxes = () => {
	const [css] = useStyletron();
	const initialState = [
		{ id: 1, label: 'Item One', checked: true },
		{ id: 2, label: 'Item Two', checked: true },
		{ id: 3, label: 'Item Three', checked: false },
		{ id: 4, label: 'Item Four', checked: true },
	];
	const [items, setItems] = React.useState<TItem>(initialState);

	const sampleReactNode = {
		color: 'var(--epods--color-grey-0)',
		borderRadius: '5px',
		border: '1px solid var(--epods--color-grey-0)',
		backgroundColor: 'var(--epods--color-lightgreen-700)',
		padding: '5px 8px',
		fontSize: 'max(var(--epods--font-size-p), 16px)',
	}

	return (
		<DropdownButton
			theme="tertiary"
			multiselect
			styleListContainer={{
				width: '300px'
			}}
			onItemSelect={(data: any) => {
				const { item } = data;
				console.log('selected', data);

				const newArrayState = items.map((localItem) => {
					// console.log('local', localItem, item);

					if (localItem.id !== item.id) {
						return localItem;
					}

					return {
						...localItem,
						checked: !item.checked
					}
				});

				console.log('newArrayState', newArrayState);

				setItems(newArrayState);
			}}
			items={items}
		>
			<div className={css(sampleReactNode)}>{items.reduce((acc: number, item: TItem) => item.checked ? ++acc : acc, 0)}</div>
		</DropdownButton>
	);
};

export const ToggleVariant = () => {
	return (
		<DropdownButton
			theme="toggle"
			styleListContainer={{
				width: '300px'
			}}
			onItemSelect={(item: any) => console.log('selected item', item)}
			items={[{ label: 'Item One', icon: "create" },
				{ label: 'Item Two', icon: 'search' },
				{ label: 'Item Three' },
				{ label: 'Item Four' },
			]}
		/>
	);
};

export const DisabledVariant = () => {
	const [css] = useStyletron();

	const sampleReactNode = {
		color: 'var(--epods--color-grey-0)',
		borderRadius: '5px',
		border: '1px solid var(--epods--color-grey-0)',
		backgroundColor: 'var(--epods--color-lightgreen-700)',
		padding: '5px 8px',
		fontSize: 'max(var(--epods--font-size-p), 16px)',
	}

	return (
		<DropdownButton
			disabled
			styleListContainer={{
				width: '300px'
			}}
			onItemSelect={(item: any) => console.log('selected item', item)}
			items={[{ label: 'Item One', icon: "create" },
				{ label: 'Item Two', icon: 'search' },
				{ label: 'Item Three' },
				{ label: 'Item Four' },
			]}
		>
			<div className={css(sampleReactNode)}>2</div>
		</DropdownButton>
	);
};

export const DropdownButtonWithCheckboxes = () => {
	const initialState = [
		{ id: 1, label: 'Item One', checked: true },
		{ id: 2, label: 'Item Two', checked: true },
		{ id: 3, label: 'Item Three', checked: false },
		{ id: 4, label: 'Item Four', checked: true },
	];

	const [items, setItems] = React.useState<TItem>(initialState);

	return (
		<DropdownButton
			styleListContainer={{
				width: '300px'
			}}
			onItemSelect={(data: any) => {
				const { item } = data;

				const newArrayState = items.map((localItem) => {
					if (localItem.id !== item.id) {
						return localItem;
					}

					return {
						...localItem,
						checked: !item.checked
					}
				});

				setItems(newArrayState);
			}}
			items={items}
		/>
	);
};