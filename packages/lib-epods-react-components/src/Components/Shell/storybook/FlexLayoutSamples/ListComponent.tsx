import React from 'react';
import { StatefulMenu } from 'baseui/menu';
import { List } from '../../../List';
import { TItem } from '../../../List/types';
import { MIcon } from '../../../Icon';

const parentListStyle = {
  style: {
    width: '300px',
  },
};

const listItemStyle = ({ $isHighlighted }: { $isHighlighted: boolean }) => {
  const listItemColor = 'var(--epods--color-grey-950)';

  return {
    color: listItemColor,
    marginLeft: '4px',
    marginRight: '4px',
    paddingTop: 'var(--epods--space-inset-xs)',
    paddingBottom: 'var(--epods--space-inset-xs)',
    lineHeight: 'var(--epods--line-height-p)',
    backgroundColor: $isHighlighted ? 'var(--epods--color-blue-50)' : 'none',
    borderRadius: '4px',
    border: 'var(--epods--list-item-transparent-border)',
    ':hover': {
      border: 'var(--epods--list-item-hover-border)',
      backgroundColor: 'transparent',
    },
  };
};

const getItemLabel = (item: TItem) => {
  const hasSubItems = (item: any) => Array.isArray(item.subList) && item.subList.length > 0;

  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>{item.label}</div>
      {hasSubItems(item) && <MIcon icon="chevron_right" size="var(--epods--icon-size-small)" title="chevron_right" />}
    </div>
  );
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

export function ListComponent(props: { id: string }) {
  return (
    <List
      onItemSelect={({ item }: { item: any }) => {
        //console.log(`${item.label} selected`);
      }}
      items={items}
      styleListContainer={{
        width: '300px',
      }}
      overrides={overridesSample}
    />
  );
}
