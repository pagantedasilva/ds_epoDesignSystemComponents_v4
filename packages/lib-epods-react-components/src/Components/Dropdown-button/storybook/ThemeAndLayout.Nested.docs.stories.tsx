import React from 'react';

import { DropdownButton } from '..';
import { TItem } from '../types';
import { List as StatefulMenu } from '../../List';
import { MIcon } from '../../Icon';
import { Badge } from '../../Badge';
import { DialogLogicBody } from '../../Filter/storybook/Filter.overlay.drupal.stories';
import { Button } from '../../Button';

export default {
  title: 'Basics/DropdownButton/Theme and layout/Nested',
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

export const Nested = () => {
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

  const ZERO_CHILD = {
    __ungrouped: [{ label: 'Un-grouped' }],
    'Group 001': [
      { label: 'Nested item one', subList: FIRST_CHILD },
      { label: 'Nested item two', subList: SECOND_CHILD },
      { divider: true },
      { label: 'Nested item three', subList: THIRD_CHILD },
      { label: 'Nested item four' },
    ],
  };
  const items = {
    __ungrouped: [{ label: 'Un-grouped' }],
    'Group 001': [
      { label: 'Nested item one', subList: FIRST_CHILD },
      { label: 'Nested item two', subList: SECOND_CHILD },
      { divider: true },
      { label: 'Nested item three', subList: THIRD_CHILD },
      { label: 'Nested item four' },
    ],
    test: [{ label: 'Nested item three', subList: ZERO_CHILD }, { label: 'Nested item four' }],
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
