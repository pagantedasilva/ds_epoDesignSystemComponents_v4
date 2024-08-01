import { Primary } from '@storybook/addon-docs';
import React, { LegacyRef } from 'react';
import { Dropdown } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Value } from '../types';
/**************************** */
import { withStyle } from 'baseui';
import { OptionListProps, StyledEmptyState, StyledList } from 'baseui/menu';
import { StyledDropdownListItem } from 'baseui/select';
import { FixedSizeList } from 'react-window';
import { optionContentStyle } from '../styles';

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

  return (
    <ListItem
      key={item.id}
      style={{
        boxSizing: 'border-box',
        ...style,
        width: 'calc(100% - 16px)',
        ...optionContentStyle(false, !!data[index].props.$isHighlighted, data[index].props),
      }}
      {...restChildProps}
    >
      {item.id}
    </ListItem>
  );
};

const VirtualDropdown = React.forwardRef((props: any, ref: LegacyRef<HTMLUListElement>) => {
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
