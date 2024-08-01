import React from 'react';

import { DropdownButton } from '..';
import { TItem } from '../types';
import { List as StatefulMenu } from '../../List';
import { MIcon } from '../../Icon';
import { Badge } from '../../Badge';
import { DialogLogicBody } from '../../Filter/storybook/Filter.overlay.drupal.stories';
import { Button } from '../../Button';

export default {
  title: 'Basics/DropdownButton/Patterns/Custom list options',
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

const listItemStyle = ({ $isHighlighted }: { $isHighlighted: boolean }) => {
  const listItemColor = 'var(--epods--color-text-primary)';
  //const listItemHoverBorder = '1px solid var(--epods--color-text-primary)';
  //const listItemTransparentBorder = '1px solid transparent';

  return {
    color: listItemColor,
    fontSize: 'var(--epods--font-size-p)',
    fontFamily: 'var(--epods--font-secondary)',
    //height: 'var(--epods--line-height-p)',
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
      /* TODO: not working properly
			getChildMenu: (item) => {
				return item.subList ? <RenderChildComponents items={item.subList} {...rest} /> : null;
			}, */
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
          /* TODO: not working properly
					getChildMenu: (item, rest) => {
						return item.subList ? <RenderChildComponents items={item.subList} {...rest}/> : null;
					}, */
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

export const CustomListOptions = () => {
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
        popoverListOverrides={overridesSample}
      />
    </>
  );
};
