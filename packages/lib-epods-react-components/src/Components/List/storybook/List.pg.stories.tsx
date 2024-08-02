import * as React from 'react';

import { List } from '../';
import { ISmartProps } from '../types';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';

export default {
  title: 'Drupal/Information/List/Playgrounds',
  component: List,
  argTypes: {
    exampleItems: {
      table: { category: 'Non-properties' },
      control: {
        type: 'select',
        options: [
          'Basic list',
          'Disabled items',
          'Icons',
          'Some icons',
          'Checkboxes (works with multiselect property)',
          'Grouped',
          'Nested',
        ],
      },
      name: 'Examples',
      options: [
        'Basic list',
        'Disabled items',
        'Icons',
        'Some icons',
        'Checkboxes (works with multiselect property)',
        'Grouped',
        'Nested',
      ],
    },
    multiselect: { table: { category: 'Control' }, control: { type: 'boolean' } },
    disabled: { table: { disable: true }, control: { type: 'boolean' } },
    theme: { table: { disable: true }, control: { type: 'boolean' } },
    onItemSelect: { table: { disable: true }, control: { type: 'boolean' } },
    items: { table: { disable: true }, control: { type: 'boolean' } },
    renderAll: { table: { disable: true }, control: { type: 'boolean' } },
    styleListContainer: { table: { disable: true }, control: { type: 'boolean' } },
  },
  parameters: {
    epo: 'drupal-playground',
    docs: {
      /* source: {
				// type: 'code' // It shows all code of story not only the button definition
			},
			description: {
				component: '',
			}, */
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
          <ArgsTable story={PRIMARY_STORY} />
        </div>
      ),
    },
  },
};

export const PlaygroundLite = ({
  items,
  exampleItems = 'Basic list',
  multiselect,
  onItemSelect,
  ...args
}: ISmartProps & { exampleItems: string }) => {
  const basicItems = [
    { label: 'Item one', tooltip: 'Tooltip text' },
    { id: 12, label: 'Item two', disabled: true },
    { id: 13, label: 'Item three' },
    { id: 14, label: 'Item four' },
  ];
  const iconItems = [
    { label: 'Item one', icon: 'home' },
    { label: 'Item two', icon: 'home' },
    { label: 'Item three', icon: 'home' },
    { label: 'Item four', icon: 'home' },
  ];
  const disabledItems = [
    { label: 'Item one', disabled: true },
    { label: 'Item two', disabled: true },
    { label: 'Item three' },
    { label: 'Item four' },
  ];
  const someIconItems = [
    { label: 'Item one', icon: 'home' },
    { label: 'Item two', icon: 'search' },
    { label: 'Item three', icon: false },
    { label: 'Item four', icon: false },
  ];
  const checkboxItems = [
    { id: 1, label: 'Item one', checked: true },
    { id: 2, label: 'Item two', checked: true },
    { id: 3, label: 'Item three', checked: false },
    { id: 4, label: 'Item four', checked: true },
  ];

  const groupedItems = {
    __ungrouped: [{ label: 'Un-grouped' }],
    'Group 001': [{ label: 'Nested item one' }, { label: 'Nested item two' }],
    '   ': [{ label: 'Nested item three' }],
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

  const nestedItems = [
    { label: 'Nested item one', subList: FIRST_CHILD },
    { label: 'Nested item two', subList: SECOND_CHILD },
    { label: 'Nested item three', subList: THIRD_CHILD },
    { label: 'Nested item four' },
  ];

  let _items: any = basicItems;
  _items = exampleItems === 'Icons' ? iconItems : _items;
  _items = exampleItems === 'Disabled items' ? disabledItems : _items;
  _items = exampleItems === 'Some icons' ? someIconItems : _items;
  _items = exampleItems === 'Checkboxes (works with multiselect property)' ? checkboxItems : _items;
  _items = exampleItems === 'Grouped' ? groupedItems : _items;
  _items = exampleItems === 'Nested' ? nestedItems : _items;

  const [loadItems, setItems] = React.useState(_items);

  const handleSelect = (data: any) => {
    setToastKey('multi: ' + data.item.label);
    const { item } = data;

    const newArrayState = loadItems.map((localItem) => {
      if (localItem.id !== item.id) {
        return localItem;
      }

      return {
        ...localItem,
        checked: !item.checked,
      };
    });

    setItems(newArrayState);
  };

  const [toastKey, setToastKey] = React.useState<any>('');

  return (
    <>
      <List
        items={loadItems}
        multiselect={multiselect}
        onItemSelect={(item: any) => {
          multiselect ? handleSelect(item) : setToastKey(item.item.label);
        }}
        // {...args}
      />
      <hr />
      <p>
        <b>Selected item: </b> {toastKey}{' '}
      </p>
    </>
  );
};
