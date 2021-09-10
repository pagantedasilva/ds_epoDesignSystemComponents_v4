import * as React from 'react';

import { DropdownButtonDoc as DropdownButton } from './DropdownButtonDoc';
import { useStyletron } from '../../../Themes';
import { TItem } from '../../DropdownButton/types';
import { StatefulMenu } from 'baseui/menu';
import { MIcon } from '../../Icon';
import { Badge } from '../../Badge';

export default {
	title: 'Basics/DropdownButton',
	component: DropdownButton,
	argTypes: {
		theme: { table: { category: 'Theme and layout' } },
		styleListContainer: { table: { category: 'Theme and layout' } },
		icon: { table: { category: 'Theme and layout' } },
		items: { table: { category: 'Content' } },
		children: { table: { category: 'Content' } },
		multiselect: { table: { category: 'Content' } },
		disabled: { table: { category: 'Theme and layout' } },
		onItemSelect: { table: { category: 'Events' }, action: 'onItemSelect' },
	},
	parameters: {
		docs: {
			source: {
				type: 'code', // It shows all code of story not only the button definition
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
			items={[{ label: 'Item One' }, { label: 'Item Two' }, { label: 'Item Three' }, { label: 'Item Four' }]}
		/>
	);
};

export const SecondaryThemeWithIcons = () => {
	return (
		<DropdownButton
			theme="secondary"
			styleListContainer={{
				width: '300px',
			}}
			onItemSelect={(item: any) => console.log('selected item', item)}
			items={[
				{ label: 'Item One', icon: 'mode_edit' },
				{ label: 'Item Two', icon: 'search' },
				{ label: 'Item Three', icon: 'home' },
				{ label: 'Item Four', icon: 'mode_edit' },
			]}
		/>
	);
};

export const TertiaryThemeWithCheckboxes = () => {
	const initialState = [
		{ id: 1, label: 'Item One', checked: true },
		{ id: 2, label: 'Item Two', checked: true },
		{ id: 3, label: 'Item Three', checked: false },
		{ id: 4, label: 'Item Four', checked: true },
	];
	const [items, setItems] = React.useState(initialState);

	return (
		<DropdownButton
			theme="tertiary"
			icon="filter_funnel"
			multiselect
			styleListContainer={{
				width: '300px',
			}}
			onItemSelect={(data: any) => {
				const { item } = data;

				const newArrayState = items.map(localItem => {
					if (localItem.id !== item.id) {
						return localItem;
					}

					return {
						...localItem,
						checked: !item.checked,
					};
				});

				setItems(newArrayState);
			}}
			items={items}
		>
			<Badge theme="green">{items.reduce((acc: number, item: TItem) => (item.checked ? ++acc : acc), 0)}</Badge>
		</DropdownButton>
	);
};

export const ToggleVariant = () => {
	return (
		<DropdownButton
			theme="toggle"
			styleListContainer={{
				width: '300px',
			}}
			onItemSelect={(item: any) => console.log('selected item', item)}
			items={[
				{ label: 'Item One', icon: 'mode_edit' },
				{ label: 'Item Two', icon: 'search' },
				{ label: 'Item Three' },
				{ label: 'Item Four' },
			]}
		/>
	);
};

export const DisabledVariant = () => {
	return (
		<DropdownButton
			disabled
			styleListContainer={{
				width: '300px',
			}}
			onItemSelect={(item: any) => console.log('selected item', item)}
			items={[
				{ label: 'Item One', icon: 'mode_edit' },
				{ label: 'Item Two', icon: 'search' },
				{ label: 'Item Three' },
				{ label: 'Item Four' },
			]}
		>
			<Badge theme="green">2</Badge>
		</DropdownButton>
	);
};

const listItemStyle = ({ $isHighlighted }: { $isHighlighted: boolean }) => {
	const listItemColor = 'var(--epods--color-text-primary)';
	const listItemHoverBorder = '1px solid var(--epods--color-text-primary)';
	const listItemTransparentBorder = '1px solid transparent';

	return {
		color: listItemColor,
		marginLeft: '4px',
		marginRight: '4px',
		paddingTop: 'var(--epods--space-inset-xs)',
		paddingBottom: 'var(--epods--space-inset-xs)',
		lineHeight: 'var(--epods--line-height-p)',
		backgroundColor: $isHighlighted ? 'var(--epods--color-blue-50)' : 'none',
		borderRadius: '4px',
		border: listItemTransparentBorder,
		':hover': {
			border: listItemHoverBorder,
			backgroundColor: 'transparent',
		},
	};
};

const getItemLabel = (item: TItem) => {
	const hasSubItems = (item: any) => Array.isArray(item.subList) && item.subList.length > 0;

	return (
		<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
			<div style={{ display: 'flex', alignItems: 'center' }}>{item.label}</div>
			{hasSubItems(item) && (
				<MIcon icon="navigate_next" size="var(--epods--icon-size-small)" title="navigate_next" />
			)}
		</div>
	);
};

const overridesSample = {
	Option: {
		props: {
			getItemLabel,
			getChildMenu: (item: any) => {
				return item.subList ? <RenderChildComponents items={item.subList} /> : null;
			},
			overrides: {
				ListItem: {
					style: listItemStyle,
				},
			},
		},
	},
};

const parentListStyle = {
	style: {
		width: '300px',
	},
};

const RenderChildComponents = ({ items: itemsParameter }: { items: any }) => (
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
							style: listItemStyle,
						},
					},
				},
			},
		}}
	/>
);

export const NestedLists = () => {
	const THIRD_CHILD = [
		{ label: 'You have to update the style' },
		{ label: '..and then the overrides props' },
		{ label: 'with a custom component' },
	];

	const SECOND_CHILD = [
		{ label: 'You have to update the style' },
		{ label: '..and then the overrides props', subList: THIRD_CHILD },
		{ label: 'with a custom component' },
	];

	const FIRST_CHILD = [
		{ label: 'You have to update the style', subList: SECOND_CHILD },
		{ label: '..and then the overrides props' },
		{ label: 'with a custom component' },
	];

	const items = [
		{ label: 'Nested item One', subList: FIRST_CHILD },
		{ label: 'Nested item Two', subList: SECOND_CHILD },
		{ label: 'Nested item Three', subList: THIRD_CHILD },
		{ label: 'Nested item Four' },
	];

	return (
		<>
			<p>
				The current sample is a custom implementation using{' '}
				<i>
					<b>overrides</b>
				</i>{' '}
				prop from baseui
			</p>
			<p>The developer has the freedom to implement any custom behaviour of dropdown button list</p>
			<DropdownButton
				onItemSelect={(item: any) => {
					console.log(`${item.label} selected`);
				}}
				items={items}
				styleListContainer={{
					width: '300px',
				}}
				overrides={overridesSample}
			/>
		</>
	);
};
