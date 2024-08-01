import React, { useState } from 'react';
import { Dropdown } from '..';
import { ISmartProps, Value } from '../types';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
/**************************** */
import { withStyle } from 'baseui';
import { StyledDropdownListItem } from 'baseui/select';
import { StyledList, StyledEmptyState, OptionListProps } from 'baseui/menu';
import { FixedSizeList } from 'react-window';
import { optionContentStyle } from '../styles';
import { useStyletron } from '../../../Themes';

//import { useVirtual } from 'react-virtual'

export default {
  title: 'Forms/Dropdown/Patterns/With Many Items',
  component: Dropdown,
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
      source: {
        type: 'code',
        code: ``,
      },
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
  const [css] = useStyletron();

  return (
    <ListItem
      overrides={{}}
      key={item.id}
      style={{
        boxSizing: 'border-box',
        ...style,
        width: 'calc(100% - 16px)',
        ...optionContentStyle({}, false, data[index].props.$isHighlighted, data[index].props),
      }}
      {...restChildProps}
    >
      {item.id}
    </ListItem>
  );
};

const VirtualDropdown = React.forwardRef((props: any, ref) => {
  const children = React.Children.toArray(props.children);
  if (!children[0] || !children[0].props.item) {
    return (
      <StyledList $style={{ height: EMPTY_LIST_HEIGHT + 'px' }} ref={ref}>
        <StyledEmptyState {...children[0].props} />
      </StyledList>
    );
  }

  const height = Math.min(MAX_LIST_HEIGHT, children.length * LIST_ITEM_HEIGHT);

  return (
    <StyledList
      ref={ref}
      style={{
        marginTop: 'var(--epods--space-inset-negative-s2)',
        marginBottom: 'var(--epods--space-inset-negative-xs)',
      }}
    >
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

export const WithManyItems = () => {
  const [value, setValue] = React.useState<Value>([]);
  return (
    <div style={{ width: '400px' }}>
      <Dropdown
        aria-label="Dropdown with many items"
        options={options}
        labelKey="id"
        valueKey="label"
        overrides={{ Dropdown: { component: VirtualDropdown } }}
        onChange={({ value }) => setValue(value)}
        value={value}
      />
    </div>
  );
};
/* 
function RowVirtualizerDynamic({ rows }) {
	const parentRef = React.useRef()

	const rowVirtualizer = useVirtual({
		size: rows.length,
		parentRef,
	})

	return (
		<>
			<div
				ref={parentRef}
				className="List"
				style={{
					height: `200px`,
					width: `400px`,
					overflow: 'auto',
				}}
			>
				<div
					style={{
						height: rowVirtualizer.totalSize,
						width: '100%',
						position: 'relative',
					}}
				>
					{rowVirtualizer.virtualItems.map(virtualRow => (
						<div
							key={virtualRow.index}
							ref={virtualRow.measureRef}
							className={virtualRow.index % 2 ? 'ListItemOdd' : 'ListItemEven'}
							style={{
								position: 'absolute',
								top: 0,
								left: 0,
								width: '100%',
								transform: `translateY(${virtualRow.start}px)`,
							}}
						>
							<div style={{ height: rows[virtualRow.index] }}>
								Row {virtualRow.index}
							</div>
						</div>
					))}
				</div>
			</div>
		</>
	)
} */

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
