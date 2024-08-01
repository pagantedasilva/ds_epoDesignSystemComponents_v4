import React from 'react';

import { DropdownButton } from './..';

import { Primary, ArgsTable, PRIMARY_STORY, Stories } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Panel, StatefulPanel } from '../../Panel';
import { IDummyProps } from '../types';

export default {
  title: 'Drupal/Basics/DropdownButton',
  component: DropdownButton,
  argTypes: {
    theme: {
      table: { category: 'Layout and content' },
      control: { type: 'radio', options: ['primary', 'secondary', 'tertiary', 'toggle'] },
      defualtValue: 'primary',
    },
    size: {
      table: { category: 'Layout and content' },
      control: { type: 'radio', options: ['mini', 'compact', 'default', 'large'] },
      defaultValue: 'default',
    },
    icon: { table: { category: 'Layout and content' }, defaultValue: 'mode_edit' },
    disabled: { table: { category: 'Control' }, defaultValue: false },
    isPopoverOpen: { table: { category: 'Control' }, defaultValue: false },
    popoverPlacement: { table: { category: 'Control' } },
    closeOnScroll: {
      table: { category: 'Control' },
      control: { type: 'boolean' },
    },
    ignoreBoundary: {
      table: { category: 'Control' },
      control: { type: 'boolean' },
    },
    isCustomSizeList: {
      table: { category: 'Control' },
      control: { type: 'boolean' },
    },
    shape: { table: { category: 'Layout and content' } },
    buttongroupShape: { table: { category: 'Layout and content' } },
    items: { table: { category: 'Content', disable: true } },
    children: { table: { category: 'Content', disable: true } },
    ref: { table: { category: 'Control', disable: true } },
    renderAll: { table: { category: 'Control', disable: true } },
    multiselect: { table: { category: 'Control' }, defaultValue: false },
    onItemSelect: { table: { category: 'Events', disable: true }, action: 'onItemSelect' },
    nestedComponent: { table: { category: 'Control' } },
    rootProps: { table: { category: 'Layout and content' } },
    exampleItems: {
      table: { category: 'Layout and content' },
      control: {
        type: 'select',
        options: ['basicItems', 'iconItems', 'someIconItems', 'groupedItems', 'nestedItems'],
      },
      defaultValue: 'iconItems',
      /* options: [
				'basicItems',
				'iconItems',
				'someIconItems',
				'checkboxItems',
				'groupedItems',
				'nestedItems'
			], */
    },
    styleListContainer: {
      table: { category: 'Styling' },
      defaultValue: {
        width: '280px',
      },
    },
  },
  parameters: {
    epo: 'drupal-playground',
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
          <ArgsTable story={PRIMARY_STORY} />
          {/* <CodeOfTheExample /> */}
        </div>
      ),
    },
  },
};

export const PlaygroundLite = (props: IDummyProps & { exampleItems: string }) => {
  const {
    icon,
    disabled,
    isPopoverOpen,
    theme,
    multiselect,
    styleListContainer,
    popoverPlacement,
    closeOnScroll,
    ignoreBoundary,
    isCustomSizeList,
    size = 'default',
    exampleItems = 'iconItems',
    ...args
  } = props;
  const basicItems = [{ label: 'Item one' }, { label: 'Item two' }, { label: 'Item three' }, { label: 'Item four' }];
  const iconItems = [
    { label: 'Item one', icon: 'create' },
    { label: 'Item two', icon: 'search' },
    { label: 'Item three', icon: 'home' },
    { label: 'Item four', icon: 'create' },
  ];
  const someIconItems = [
    { label: 'Item one', icon: 'create' },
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

  const _items = {
    basicItems,
    iconItems,
    someIconItems,
    groupedItems,
    nestedItems,
  };

  const [items, setItems] = React.useState(multiselect ? checkboxItems : _items[exampleItems || 'basicItems']);

  const handleSelect = (data: any) => {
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
  };

  const myRef = React.useRef(null);

  return (
    <div style={{ height: '420px', padding: '220px 0 0 300px' }} className="resizable" ref={myRef}>
      <DropdownButton
        /* {...args} */
        icon={icon}
        size={size}
        popoverPlacement={popoverPlacement}
        ignoreBoundary={ignoreBoundary}
        isCustomSizeList={isCustomSizeList}
        disabled={disabled}
        isPopoverOpen={isPopoverOpen}
        closeOnScroll={closeOnScroll}
        theme={theme}
        multiselect={multiselect}
        styleListContainer={styleListContainer}
        onItemSelect={(item: any) => (multiselect ? handleSelect(item) : console.log('selected item', item))}
        items={items}
      />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
    </div>
  );
};

const CodeOfTheExample = () => {
  return (
    <div style={{ height: '220px' }}>
      <StatefulPanel title="Complete code" expanded>
        <pre>
          <code>
            {`export const PlaygroundLite = ({
	exampleItems = 'basicItems',
	icon,
	disabled,
	theme,
	multiselect,
	styleListContainer,
	...args
}) => {
	const basicItems = [{ label: 'Item one' }, { label: 'Item two' }, { label: 'Item three' }, { label: 'Item four' }];
	const iconItems = [
		{ label: 'Item one', icon: 'create' },
		{ label: 'Item two', icon: 'search' },
		{ label: 'Item three', icon: 'home' },
		{ label: 'Item four', icon: 'create' },
	];
	const someIconItems = [
		{ label: 'Item one', icon: 'create' },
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
	_items = exampleItems == 'iconItems' ? iconItems : _items;
	_items = exampleItems == 'someIconItems' ? someIconItems : _items;
	_items = exampleItems == 'checkboxItems (works with multiselect property)' ? checkboxItems : _items;
	_items = exampleItems == 'groupedItems' ? groupedItems : _items;
	_items = exampleItems == 'nestedItems' ? nestedItems : _items;

	const [items, setItems] = React.useState(_items);

	const handleSelect = (data: any) => {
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
	};

	return (
		<div style={{ height: '220px' }}>
			<DropdownButton
				{...args}
				icon={icon}
				disabled={disabled}
				theme={theme}
				multiselect={multiselect}
				styleListContainer={styleListContainer}
				onItemSelect={(item: any) => (multiselect ? handleSelect(item) : console.log('selected item', item))}
				items={items}
			/>
		</div>
	);
};`}
          </code>
        </pre>
      </StatefulPanel>
    </div>
  );
};
