import React from 'react';
import { Dropdown } from '..';
import { Value } from '../types';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs';
/**************************** */
import { withStyle } from 'baseui';
import { StyledDropdownListItem } from 'baseui/select';
import { StyledList, StyledEmptyState, OptionListProps } from 'baseui/menu';
import { FixedSizeList } from 'react-window';
import { optionContentStyle } from '../styles';

//import { useVirtual } from 'react-virtual'

export default {
	title: 'Drupal/Forms/Dropdown/WithManyItems',
	component: Dropdown,
	parameters: {
		epo: 'drupal-playground',
		docs: {
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					<Primary />
				</div>
			),
		},
	},
};

const LIST_ITEM_HEIGHT = 36;
const EMPTY_LIST_HEIGHT = 72;
const MAX_LIST_HEIGHT = 500;
const ListItem = withStyle(StyledDropdownListItem, {
	paddingTop: 0,
	paddingBottom: 0,
	display: 'flex',
	alignItems: 'center',
});

const FixedSizeListItem = ({
	data,
	index,
	style,
}: {
	data: { props: OptionListProps }[];
	index: number;
	style: React.CSSProperties;
}) => {
	const { item, overrides, ...restChildProps } = data[index].props;

	return (
		<ListItem
			key={item.id}
			style={{
				boxSizing: 'border-box',
				...style,
				width: '98%',
				...optionContentStyle(false, data[index].props.$isHighlighted as boolean, data[index].props),
			}}
			{...restChildProps}
		>
			{item.id}
		</ListItem>
	);
};

const VirtualDropdown = React.forwardRef((props: any, ref: any) => {
	const children: any = React.Children.toArray(props.children);
	if (!children[0] || !children[0].props.item) {
		return (
			<StyledList $style={{ height: EMPTY_LIST_HEIGHT + 'px' }} ref={ref}>
				<StyledEmptyState {...children[0].props} />
			</StyledList>
		);
	}

	const height = Math.min(MAX_LIST_HEIGHT, children.length * LIST_ITEM_HEIGHT);

	return (
		<StyledList ref={ref}>
			<FixedSizeList
				width="100%"
				height={height}
				itemCount={children.length}
				itemData={children}
				itemKey={(index: number, data: { props: OptionListProps }[]) => data[index].props.item.id}
				itemSize={LIST_ITEM_HEIGHT}
			>
				{FixedSizeListItem}
			</FixedSizeList>
		</StyledList>
	);
});

const options: { id: number; label: number }[] = [];
for (let i = 0; i < 10000; i += 1) {
	options.push({
		id: i,
		label: i,
	});
}

export const Example = () => {
	const [value, setValue] = React.useState<Value>([]);
	return (
		<Dropdown
			aria-label="Dropdown with many items"
			options={options}
			labelKey="id"
			valueKey="label"
			overrides={{ Dropdown: { component: VirtualDropdown } }}
			onChange={({ value }) => setValue(value)}
			value={value}
		/>
	);
};

/*
return (
	<StyledList ref={ref}>
		<FixedSizeList
			width="100%"
			height={height}
			itemCount={children.length}
			itemData={children}
			itemKey={(
				index: number,
				data: { props: OptionListProps }[],
			) => data[index].props.item.id}
			itemSize={LIST_ITEM_HEIGHT}
		>
			{FixedSizeListItem}
		</FixedSizeList>
	</StyledList>
);*/
