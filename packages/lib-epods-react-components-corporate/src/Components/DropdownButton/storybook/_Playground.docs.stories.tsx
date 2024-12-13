import React from 'react';
import { DropdownButton } from '..';
import { DropdownButtonProps } from '../types';
import { argTypes } from './config/argTypes';

import { Tooltip } from '../../Tooltip';


export default {
  title: 'Basics/DropdownButton',
  component: DropdownButton,
  argTypes: argTypes,
};

// export const Playground = ({ ...args }: DropdownButtonProps) => {
export const PlaygroundLite = (props: DropdownButtonProps & { exampleItems: string }) => {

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
    iconChevron,
    showArrow,
    shape,
    ...args
  } = props;

  const basicItems = [{ label: 'Item one' }, { label: 'Item two' }, { label: 'Item three' }, { label: 'Item four' }];
  const iconItems = [
    // { id: 'icons_1', label: 'Item one', icon: 'create' },
    // { id: 'icons_2', label: 'Item two', icon: 'search' },
    // { id: 'icons_3', label: 'Item three', icon: 'home' },
    // { id: 'icons_4', label: 'Item four', icon: 'create' },
    { id: 'icons_1', label: 'Search', icon: 'search' },
    { id: 'icons_2', label: 'Print', icon: 'print' },
    { id: 'icons_3', label: 'RSS Feed', icon: 'rss_feed' },
    { id: 'icons_4', label: 'Contact the editor team', icon: 'flag' },
  ];
  const someIconItems = [
    { id: 'someicons_1', label: 'Item one', icon: 'create' },
    { id: 'someicons_2', label: 'Item two', icon: 'search' },
    { id: 'someicons_3', label: 'Item three', icon: false },
    { id: 'someicons_4', label: 'Item four', icon: false },
  ];
  const checkboxItems = [
    { id: 'checkbox_1', label: 'Item one', checked: true },
    { id: 'checkbox_2', label: 'Item two', checked: true },
    { id: 'checkbox_3', label: 'Item three', checked: false },
    { id: 'checkbox_4', label: 'Item four', checked: true },
  ];

  const groupedItems = {
    __ungrouped: [{ id: 'ungrouped_1', label: 'Un-grouped' }],
    'Group 001': [
      { id: 'grouped_1', label: 'Nested item one' },
      { id: 'grouped_1', label: 'Nested item two' },
    ],
    '   ': [{ id: 'ungrouped_2', label: 'Nested item three' }],
  };

  const THIRD_CHILD = [
    { id: '3.1', label: 'You have to update the style' },
    { id: '3.2', label: '..and then the overrides props' },
    { id: '3.3', label: 'with a custom component' },
  ];

  const SECOND_CHILD = [
    { id: '2.1', label: 'You have to update the style' },
    { id: '2.2', label: '..and then the overrides props', subList: THIRD_CHILD },
    { id: '2.3', label: 'with a custom component' },
  ];

  const FIRST_CHILD = [
    { id: '1.1', label: 'You have to update the style', subList: SECOND_CHILD },
    { id: '1.2', label: '..and then the overrides props' },
    { id: '1.3', label: 'with a custom component' },
  ];

  const nestedItems = [
    { id: 'nested_1', label: 'Nested item one', subList: FIRST_CHILD },
    { id: 'nested_2', label: 'Nested item two', subList: SECOND_CHILD },
    { id: 'nested_3', label: 'Nested item three', subList: THIRD_CHILD },
    { id: 'nested_4', label: 'Nested item four' },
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
    <div style={{ height: '200px' }}>

      <Tooltip
        triggerType="hover"
        mouseTooltipLifetime={5000}
        mouseTooltipDelay={0}
        placement="right"
        content={
            <>Select an option</>
        }
      >
        <span>
          <DropdownButton 
           popoverListOverrides={{ List: { props: { 'data-testid': 'test id list' } } }}
           showArrow={showArrow}
           iconChevron={iconChevron}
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
           items={items}
           shape={shape}
           onItemSelect={(item: any) => (multiselect ? handleSelect(item) : console.log('selected item', item))}
           popoverOverrides={args.popoverOverrides}
           popoverMountNode={myRef.current || undefined}
          />
        </span>
      </Tooltip>
      <small ref={myRef}></small>
    </div >
  );
};

