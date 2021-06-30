import * as React from 'react';

import { DropdownButtonDoc as DropdownButton } from './DropdownButtonDoc';
import { useStyletron } from "../../../Themes";
import { TItem } from "../../DropdownButton/types";
import { StatefulMenu } from "baseui/menu";
import { MIcon } from "../../Icon";

export default {
	title: 'Basics/DropdownButton',
	component: DropdownButton,
	argTypes: {
		theme: { table: { category: 'Theme and layout' } },
		styleListContainer: { table: { category:'Theme and layout' } },
		icon: { table: { category:'Theme and layout' } },
		items: { table: { category: 'Content' } },
		children: { table: { category: 'Content' } },
		multiselect: { table: { category: 'Content' } },
		disabled: { table: { category:'Theme and layout' } },
		onItemSelect: { table: { category: 'Events' }, action: 'onItemSelect'},
	},
	parameters: {
		docs: {
			source: {
				type: 'code' // It shows all code of story not only the button definition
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
				width: '300px',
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
	const [items, setItems] = React.useState(initialState);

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

const listItemStyle = ({$isHighlighted }:{ $isHighlighted: boolean }) => {
	const listItemColor = 'var(--epods--color-grey-950)';
	const listItemHoverBorder = '1px solid var(--epods--color-grey-950)';

	return {
		color: listItemColor,
		marginLeft: '4px',
		marginRight: '4px',
		backgroundColor: $isHighlighted ? 'var(--epods--color-blue-50)' : 'none',
		borderRadius: '4px',
		':hover': {
			borderWidth: listItemHoverBorder,
			backgroundColor: 'transparent',
		},
	}
}

const getItemLabel = (item: TItem) => {
	const hasSubItems = (item: any) => Array.isArray(item.subList) && item.subList.length > 0

	return <div style={{ display: 'flex', justifyContent: 'space-between' }}>
		<div style={{ display: 'flex', alignItems: 'center' }}>
			{item.label}
		</div>
		{hasSubItems(item) && <MIcon
			icon="chevron_right"
			size="var(--epods--icon-size-small)"
			title="chevron_right" />}
	</div>
}

const overridesSample = {
	Option: {
		props: {
			getItemLabel,
			getChildMenu: (item: any) => {
				return item.subList ? <RenderChildComponents items={item.subList} /> : null;
			},
			overrides: {
				ListItem: {
					style: listItemStyle
				},
			},
		}
	}
}

const parentListStyle = {
	style: {
		width: '300px'
	}
}

const RenderChildComponents = ({ items: itemsParameter }:{ items: any }) =>
	<StatefulMenu
		size="compact"
		items={itemsParameter}
		overrides={{
			List: parentListStyle,
			Option: {
				props: {
					getItemLabel,
					getChildMenu: (item: any) => {
						return item.subList ? <RenderChildComponents items={item.subList} /> : null;
					},
					overrides: {
						ListItem: {
							style: listItemStyle
						},
					},
				}
			}
		}}
	/>

export const NestedLists = () => {
	const THIRD_CHILD = [
		{ label: 'You have to update the style' },
		{ label: '..and then the overrides props' },
		{ label: 'with a custom component' }
	];

	const SECOND_CHILD = [
		{ label: 'You have to update the style' },
		{ label: '..and then the overrides props', subList: THIRD_CHILD },
		{ label: 'with a custom component' }
	];

	const FIRST_CHILD = [
		{ label: 'You have to update the style', subList: SECOND_CHILD },
		{ label: '..and then the overrides props' },
		{ label: 'with a custom component' }
	];

	const items = [
		{ label: 'Nested item One', subList: FIRST_CHILD },
		{ label: 'Nested item Two', subList: SECOND_CHILD },
		{ label: 'Nested item Three', subList: THIRD_CHILD },
		{ label: 'Nested item Four' },
	];

	return (
		<>
			<p>The current sample is a custom implementation using <i><b>overrides</b></i> prop from baseui</p>
			<p>The developer has the freedom to implement any custom behaviour of dropdown button list</p>
			<DropdownButton
				onItemSelect={(item: any) => {
					console.log(`${item.label} selected`);
				}}
				items={items}
				styleListContainer={{
					width: '300px'
				}}
				overrides={overridesSample}
			/>
		</>
	);
};
