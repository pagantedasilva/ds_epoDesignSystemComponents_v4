import React from 'react';

import { DropdownButton } from '../';
import { TItem } from '../../Dropdown-button/types';
import { List as StatefulMenu } from '../../List';
import { MIcon } from '../../Icon';
import { Badge } from '../../Badge';
import { DialogLogicBody } from '../../Filter/storybook/Filter.overlay.drupal.stories';
import { Button } from '../../Button';

export default {
  title: 'Basics/DropdownButton',
  component: DropdownButton,
  argTypes: {
    theme: { table: { category: 'Theme and layout' } },
    styleListContainer: { table: { category: 'Theme and layout' } },
    icon: { table: { category: 'Theme and layout' } },
    popoverPlacement: { table: { category: 'Theme and layout' } },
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
      icon="mode_edit"
      aria-label="edit"
      styleListContainer={{
        width: '300px',
      }}
      onItemSelect={(item: any) => console.log('selected item', item)}
      items={[{ label: 'Item one' }, { label: 'Item two' }, { label: 'Item three' }, { label: 'Item four' }]}
    />
  );
};

export const CustomContentBasic = () => {
  const [event, setEvent] = React.useState(null);
  return (
    <DropdownButton
      icon="mode_edit"
      styleListContainer={{
        width: '300px',
      }}
      callToClose={event}
      onItemSelect={(item: any) => console.log('selected item', item)}
      nestedComponent={
        <div className="bg p-m">
          <p>Lorem ipsun ....</p>
          <Button onClick={(e) => setEvent(e)}>option 1</Button>
          <p>Lorem ipsun ....</p>
          <Button onClick={(e) => setEvent(e)}>option 2</Button>
          <p>Lorem ipsun ....</p>
          <Button onClick={(e) => setEvent(e)}>option 3</Button>
        </div>
      }
    />
  );
};

export const PrimaryBasicFilter = () => {
  const [items, setItems] = React.useState(4);
  const childRef = React.useRef();

  const handleUpdateItems = (count: number) => {
    console.log('items count: ', count);
    setItems(count);
  };
  return (
    <DropdownButton
      theme="tertiary"
      ref={childRef}
      styleListContainer={{
        width: '350px',
      }}
      nestedComponent={
        <div className="p-s">
          <DialogLogicBody
            updateItemsCount={(data: number) => {
              handleUpdateItems(data);
            }}
            handleClose={() => childRef?.current?.setClose()}
          />
        </div>
      }
    >
      {items} of 10
    </DropdownButton>
  );
};

export const SecondaryThemeWithIcons = () => {
  return (
    <DropdownButton
      icon="mode_edit"
      aria-label="edit"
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
    { id: 1, label: 'Item one', checked: true },
    { id: 2, label: 'Item two', checked: true },
    { id: 3, label: 'Item three', checked: false },
    { id: 4, label: 'Item four', checked: true },
  ];
  const [items, setItems] = React.useState(initialState);

  return (
    <DropdownButton
      icon="mode_edit"
      theme="tertiary"
      multiselect
      styleListContainer={{
        width: '300px',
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
    >
      <Badge theme="green" className="ml-xs">
        {items.reduce((acc: number, item: TItem) => (item.checked ? ++acc : acc), 0)}
      </Badge>
    </DropdownButton>
  );
};

export const ToggleVariant = () => {
  const [item, setItem] = React.useState({ label: 'Item one', icon: 'mode_edit' });
  return (
    <DropdownButton
      icon={item.icon}
      theme="toggle"
      aria-label="edit"
      styleListContainer={{
        width: '220px',
      }}
      onItemSelect={(item: any) => setItem(item.item)}
      items={[
        { label: 'Item One', icon: 'mode_edit' },
        { label: 'Item Two', icon: 'search' },
        { label: 'Item Three', icon: false },
        { label: 'Item Four', icon: false },
      ]}
    />
  );
};

export const DisabledVariant = () => {
  return (
    <DropdownButton
      icon="mode_edit"
      disabled
      styleListContainer={{
        width: '300px',
      }}
      onItemSelect={(item: any) => console.log('selected item', item)}
      items={[
        { label: 'Item One', icon: 'mode_edit' },
        { label: 'Item Two', icon: 'search' },
        { label: 'Item Three', icon: false },
        { label: 'Item Four', icon: false },
      ]}
    >
      <Badge theme="green">2</Badge>
    </DropdownButton>
  );
};

const ITEMS = {
  __ungrouped: [{ id: 'Black', color: '#000000' }],
  Blueish: [
    { id: 'AliceBlue', color: '#F0F8FF' },
    { id: 'Aqua', color: '#00FFFF' },
    { id: 'Aquamarine', color: '#7FFFD4' },
  ],
  Whiteish: [
    { id: 'AntiqueWhite', color: '#FAEBD7' },
    { id: 'Azure', color: '#F0FFFF' },
    { id: 'Beige', color: '#F5F5DC' },
  ],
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

  const items = {
    __ungrouped: [{ label: 'Un-grouped' }],
    'Group 001': [
      { label: 'Nested item one', subList: FIRST_CHILD },
      { label: 'Nested item two', subList: SECOND_CHILD },
    ],
    '   ': [{ label: 'Nested item three', subList: THIRD_CHILD }, { label: 'Nested item four' }],
  };

  return (
    <>
      <DropdownButton
        aria-label="edit"
        icon="mode_edit"
        onItemSelect={(item: any) => {
          console.log(`${item.item.label} selected`, item);
        }}
        items={items}
        styleListContainer={{
          width: '300px',
        }}
      />
    </>
  );
};

const listItemStyle = ({ $isHighlighted }: { $isHighlighted: boolean }) => {
  const listItemColor = 'var(--epods--color-text-primary)';
  //const listItemHoverBorder = '1px solid var(--epods--color-text-primary)';
  //const listItemTransparentBorder = '1px solid transparent';

  return {
    color: listItemColor,
    fontSize: 'var(--epods--font-size-p)',
    fontFamily: 'var(--epods--font-secondary)',
    height: 'var(--epods--line-height-p)',
    marginLeft: 0,
    paddingTop: 'var(--epods--space-inset-m)',
    paddingBottom: 'var(--epods--space-inset-m)',
    lineHeight: 'var(--epods--line-height-p)',
    backgroundColor: $isHighlighted ? 'var(--epods--color-blue-50)' : 'none',
    borderRadius: '0px',
    border: 'var(--epods--list-item-transparent-border)',
    ':hover': {
      border: 'var(--epods--list-item-hover-border)',
      backgroundColor: 'var(--epods--color-blue-50)',
    },
  };
};

const getItemLabel = (item: TItem) => {
  const hasSubItems = (item: any) => Array.isArray(item.subList) && item.subList.length > 0;

  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <MIcon icon={item.icon as string} size="32px" className="mr-s" color="var(--epods--color-text-ds-blue)" />
        <div>
          <b>{item.label}</b>
          <br />
          <small>{item.custom.subLabel}</small>
        </div>
      </div>
      {hasSubItems(item) && <MIcon icon="navigate_next" size="var(--epods--icon-size-small)" title="navigate_next" />}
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
    onItemSelect={(item: any) => {
      console.log(`${item.item.label} selected`);
    }}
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

export const CustomLists = () => {
  const THIRD_CHILD = [
    {
      icon: 'description',
      label: 'You have to update the style',
      custom: { subLabel: 'You have to update the style' },
    },
    {
      icon: 'description',
      label: '..and then the overrides props',
      custom: { subLabel: '..and then the overrides props' },
    },
    { icon: 'description', label: 'with a custom component', custom: { subLabel: 'with a custom component' } },
  ];

  const SECOND_CHILD = [
    {
      icon: 'description',
      label: 'You have to update the style',
      custom: { subLabel: 'You have to update the style' },
    },
    {
      icon: 'folder',
      label: '..and then the overrides props',
      subList: THIRD_CHILD,
      custom: { subLabel: '..and then the overrides props' },
    },
    { icon: 'description', label: 'with a custom component', custom: { subLabel: 'with a custom component' } },
  ];

  const FIRST_CHILD = [
    {
      icon: 'folder',
      label: 'You have to update the style',
      subList: SECOND_CHILD,
      custom: { subLabel: 'You have to update the style' },
    },
    {
      icon: 'description',
      label: '..and then the overrides props',
      custom: { subLabel: '..and then the overrides props' },
    },
    { icon: 'description', label: 'with a custom component', custom: { subLabel: 'with a custom component' } },
  ];

  const items = [
    { icon: 'folder', label: 'Nested item one', subList: FIRST_CHILD, custom: { subLabel: 'Nested item one' } },
    { icon: 'folder', label: 'Nested item two', subList: SECOND_CHILD, custom: { subLabel: 'Nested item two' } },
    { icon: 'folder', label: 'Nested item three', subList: THIRD_CHILD, custom: { subLabel: 'Nested item three' } },
    { icon: 'description', label: 'Nested item four', custom: { subLabel: 'Nested item four' } },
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
        aria-label="edit"
        icon="mode_edit"
        onItemSelect={(item: any) => {
          console.log(`${item.item.label} selected`);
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

export const OnCloseExample = () => {
  const [item, setItem] = React.useState({ label: 'Item one', icon: 'mode_edit' });
  return (
    <DropdownButton
      icon={item.icon}
      theme="toggle"
      aria-label="edit"
      styleListContainer={{
        width: '220px',
      }}
      onItemSelect={(item: any) => setItem(item.item)}
      onClose={() => console.log('Main window closed')}
      items={[
        { label: 'Item One', icon: 'mode_edit' },
        { label: 'Item Two', icon: 'search' },
        { label: 'Item Three', icon: false },
        { label: 'Item Four', icon: false },
      ]}
    />
  );
};
