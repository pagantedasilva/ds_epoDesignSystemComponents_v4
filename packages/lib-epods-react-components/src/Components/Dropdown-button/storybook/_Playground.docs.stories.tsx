import React from 'react';

import { DropdownButton } from '..';
import { LayerTooltip } from '../../Layer';
import { StatefulPanel } from '../../Panel';
import { Paragraph } from '../../Typography';
import { IDummyProps } from '../types';

import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';

export default {
  title: 'Basics/DropdownButton',
  component: DropdownButton,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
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
    isLoading,
    size = 'default',
    exampleItems = 'iconItems',
    showArrow,
    ...args
  } = props;
  const basicItems = [{ label: 'Item one' }, { label: 'Item two' }, { label: 'Item three' }, { label: 'Item four' }];
  const iconItems = [
    { id: 1, label: 'Item one', icon: 'create' },
    { id: 2, label: 'Item two', icon: 'search' },
    { id: 3, label: 'Item three', icon: 'home' },
    { id: 4, label: 'Item four', icon: 'create' },
  ];
  const someIconItems = [
    { id: 1, label: 'Item one', icon: 'create' },
    { id: 2, label: 'Item two', icon: 'search' },
    { id: 3, label: 'Item three', icon: false },
    { id: 4, label: 'Item four', icon: false },
  ];
  const checkboxItems = [
    { id: 'checkbox_1', label: 'Item one', checked: true },
    { id: 'checkbox_2', label: 'Item two', checked: true },
    { id: 'checkbox_3', label: 'Item three', checked: false },
    { id: 'checkbox_4', label: 'Item four', checked: true },
  ];

  const groupedItems = {
    __ungrouped: [{ id: 1, label: 'Un-grouped' }],
    'Group 001': [
      { id: 2, label: 'Nested item one' },
      { id: 3, label: 'Nested item two' },
    ],
    '   ': [{ id: 4, label: 'Nested item three' }],
  };

  const THIRD_CHILD = [
    { id: 1, label: 'You have to update the style' },
    { id: 2, label: '..and then the overrides props' },
    { id: 3, label: 'with a custom component' },
  ];

  const SECOND_CHILD = [
    { id: 1, label: 'You have to update the style' },
    { id: 2, label: '..and then the overrides props', subList: THIRD_CHILD },
    { id: 3, label: 'with a custom component' },
  ];

  const FIRST_CHILD = [
    { id: 1, label: 'You have to update the style', subList: SECOND_CHILD },
    { id: 2, label: '..and then the overrides props' },
    { id: 3, label: 'with a custom component' },
  ];

  const nestedItems = [
    { id: 1, label: 'Nested item one', subList: FIRST_CHILD },
    { id: 2, label: 'Nested item two', subList: SECOND_CHILD },
    { id: 3, label: 'Nested item three', subList: THIRD_CHILD },
    { id: 4, label: 'Nested item four' },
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

  React.useEffect(() => {
    setItems(multiselect ? checkboxItems : _items[exampleItems || 'basicItems']);
  }, [exampleItems]);

  const myRef = React.useRef(null);

  return (
    <>
      <DropdownButton
        /* {...args} */
        popoverListOverrides={{ List: { props: { 'data-testid': 'test id list' } } }}
        showArrow={showArrow}
        icon={icon}
        size={size}
        isLoading={isLoading}
        popoverPlacement={popoverPlacement}
        ignoreBoundary={ignoreBoundary}
        disabled={disabled}
        isPopoverOpen={isPopoverOpen}
        closeOnScroll={closeOnScroll}
        theme={theme}
        multiselect={multiselect}
        styleListContainer={styleListContainer}
        onItemSelect={(item: any) => (multiselect ? handleSelect(item) : console.log('selected item', item))}
        items={items}
        popoverOverrides={args.popoverOverrides}
        popoverMountNode={myRef.current}
        onClose={() => {
          console.log('onClose');
        }}
        onOpenCallback={() => {
          console.log('onOpenCallback');
        }}
      >
        <span className="sr-only">Edit</span>
      </DropdownButton>
      <small ref={myRef}></small>
    </>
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
