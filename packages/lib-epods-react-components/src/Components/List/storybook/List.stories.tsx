import * as React from 'react';

import { StatefulMenu } from 'baseui/menu';
import { useStyletron } from 'styletron-react';
import { List } from '../index';
import { Button } from '../../Button';
import { Badge } from '../../Badge';
import { TreeView, TreeItem, LabelArrow, Label, LabelActions, LabelContainer } from '../../Treeview';
import { flattenTree } from '../../Treeview/TreeView/utils';
import { TItem } from '../types';
import { MIcon } from '../../Icon';
import { size } from 'lodash';

export default {
  title: 'Information/List',
  component: List,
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

const ITEMS = {
  __ungrouped: [{ label: 'Black', color: '#000000' }],
  Blueish: [
    { label: 'AliceBlue', color: '#F0F8FF' },
    { label: 'Aqua', color: '#00FFFF' },
    { label: 'Aquamarine', color: '#7FFFD4' },
  ],
  Whiteish: [
    { label: 'AntiqueWhite', color: '#FAEBD7' },
    { label: 'Azure', color: '#F0FFFF' },
    { label: 'Beige', color: '#F5F5DC' },
  ],
};

export const ListBase = () => {
  return (
    <>
      <List items={[{ label: 'Item One' }, { label: 'Item Two' }, { label: 'Item Three' }, { label: 'Item Four' }]} />
    </>
  );
};

export const GroupedList = () => {
  return (
    <>
      <List items={ITEMS} />
    </>
  );
};

export const ListWithIcons = () => {
  return (
    <List
      styleListContainer={{
        width: '300px',
        boxShadow: '0 0 0 transparent',
      }}
      onItemSelect={(item: any) => console.log('selected item', item)}
      items={[
        { label: 'Item One', icon: 'mode_edit' },
        { label: 'Item Two', icon: 'search' },
        { label: 'Item Three', icon: false },
        { label: 'Item Four', icon: false },
      ]}
    />
  );
};

export const ListWithCheckboxes = () => {
  const initialState = [
    { id: 1, label: 'Item One', checked: true },
    { id: 2, label: 'Item Two', checked: true },
    { id: 3, label: 'Item Three', checked: false },
    { id: 4, label: 'Item Four', checked: true },
  ];

  const [items, setItems] = React.useState<TItem[]>(initialState);

  return (
    <List
      styleListContainer={{
        width: '300px',
        backgroundColor: 'var(--epods--color-bg)',
      }}
      onItemSelect={(data: any) => {
        const { item } = data;

        const newArrayState = items.map((localItem) => {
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
      multiselect
    />
  );
};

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
    <List
      onItemSelect={(item: any) => {
        console.log(`${item.item.label} selected`);
      }}
      items={items}
      styleListContainer={{
        width: '300px',
      }}
    />
  );
};

const getItemLabel = (item: TItem) => {
  const hasSubItems = (item: any) => Array.isArray(item.subList) && item.subList.length > 0;

  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>{item.label}</div>
      {hasSubItems(item) && <MIcon icon="navigate_next" size="var(--epods--icon-small)" title="navigate_next" />}
    </div>
  );
};

const parentListStyle = {
  style: {
    width: '300px',
  },
};

const listItemStyle = ({ $isHighlighted }: { $isHighlighted: boolean }) => {
  const listItemColor = $isHighlighted ? 'var(--epods--color-text-primary)' : 'var(--epods--color-text-primary)';

  return {
    color: listItemColor,
    marginLeft: '4px',
    marginRight: '4px',
    paddingTop: 'var(--epods--space-inset-xs)',
    paddingBottom: 'var(--epods--space-inset-xs)',
    lineHeight: 'var(--epods--line-height-p)',
    backgroundColor: $isHighlighted ? 'var(--epods--color-bg-active)' : 'none',
    borderRadius: '4px',
    border: 'var(--epods--list-item-transparent-border)',
    ':hover': {
      border: 'var(--epods--list-item-hover-border)',
      backgroundColor: 'transparent',
    },
  };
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

export const CustomLists = () => {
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
    <List
      onItemSelect={(item: any) => {
        console.log(`${item.item.label} selected`);
      }}
      items={items}
      styleListContainer={{
        width: '300px',
        backgroundColor: 'var(--epods--color-bg)',
      }}
      overrides={overridesSample}
    />
  );
};

export const ListWithCustomLabels = () => {
  const hasListSubItems = (item: any) => Array.isArray(item.subList) && item.subList.length > 0;

  return (
    <List
      items={[
        {
          label: 'L1: Element 1',
          subList: [
            {
              label: 'L2: Element 1',
              subList: [{ label: 'L3: Element 1' }],
            },
          ],
        },
      ]}
      customItem={(item: any) => (
        <div className={'d-flex justify-content-between align-items-center w-100'}>
          Custom label: {item.label}
          {hasListSubItems(item) && (
            <MIcon icon="navigate_next" size="var(--epods--icon-small)" title="navigate_next" />
          )}
        </div>
      )}
    />
  );
};

const folder = {
  name: '',
  children: [
    {
      name: 'Fruits',
      extra: 'extra',
      children: [
        { name: 'Avocados', id: 'Avocados' },
        { name: 'Bananas' },
        { name: 'Berries' },
        { name: 'Oranges' },
        { name: 'Pears' },
      ],
    },
    {
      name: 'Drinks',
      children: [
        { name: 'Apple Juice' },
        { name: 'Chocolate' },
        { name: 'Coffee' },
        {
          name: 'Tea',
          children: [{ name: 'Black Tea' }, { name: 'Green Tea' }, { name: 'Red Tea' }, { name: 'Matcha' }],
        },
      ],
    },
    {
      name: 'Vegetables',
      children: [{ name: 'Beets' }, { name: 'Carrots' }, { name: 'Celery' }, { name: 'Lettuce' }, { name: 'Onions' }],
    },
  ],
};

const data = flattenTree(folder);

export const ListWithCustomComponents = () => {
  const hasListSubItems = (item: any) => Array.isArray(item.subList) && item.subList.length > 0;
  const [text, setText] = React.useState('');

  return (
    <List
      isCustom
      styleListContainer={{
        width: '350px',
        height: 'fit-content',
        backgroundColor: 'var(--epods--color-bg)',
      }}
      items={[
        {
          label: 'L1: Element 1',
          subList: [
            {
              label: 'L2: Element 1',
              subList: [{ label: 'L3: Element 1' }],
            },
          ],
        },
      ]}
      customItem={(item: any) => (
        <>
          <div className="qb-autosuggestion-submenu">
            <div className="qb-concept-tree__wrapper">
              <TreeView
                data={data}
                multiSelect
                propagateSelect
                propagateSelectUpwards
                togglableSelect
                className="basic"
                aria-label="basic example tree"
                onSelect={({ treeState, element, isSelected, ...rest }) => {
                  isSelected && setText(element.name);
                }}
                nodeRenderer={({ element, getNodeProps, isExpanded, isBranch }) => (
                  <TreeItem {...getNodeProps()}>
                    <LabelContainer>
                      <LabelArrow isOpen={isExpanded} isBranch={isBranch} />
                      <Label>{element.name}</Label>
                      <LabelActions>
                        100{' '}
                        <Badge className="ml-s" theme="green">
                          1
                        </Badge>
                      </LabelActions>
                    </LabelContainer>
                  </TreeItem>
                )}
              />
            </div>
            <div className="qb-autosuggestion-menu__footer">
              <div className="concept-popup__action">
                <Button theme="secondary" size="compact">
                  Replace
                </Button>
                <Button type="button" size="compact">
                  Add
                </Button>
              </div>
            </div>
          </div>
          {hasListSubItems(item) && (
            <MIcon icon="navigate_next" size="var(--epods--icon-small)" title="navigate_next" />
          )}
        </>
      )}
    />
  );
};
