import React from 'react';

import { Button, ButtonProps } from '..';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { TButton } from '..';
import { Link } from '../../Link';
import { DropdownButton } from '../../Dropdown-button';
import { Badge } from '../../Badge';
import { TItem } from '../../Dropdown-button/types';

export default {
  title: 'Drupal/Basics/Button/Dropdown',
  component: Button,

  parameters: {
    epo: 'drupal-playground',
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
      source: {
        type: 'code',
        code: `export const Example = () => {
	const initialState = [
		{ id: 1, label: 'Item one', checked: true },
		{ id: 2, label: 'Item two', checked: true },
		{ id: 3, label: 'Item three', checked: false },
	];
	const [items, setItems] = React.useState(initialState);

	return (
		<div style={{ height: '200px' }}>
			<DropdownButton
				icon="mode_edit"
				theme="tertiary"
				multiselect
				styleListContainer={{
					width: '300px',
				}}
				onItemSelect={(data: any) => {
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
				}}
				items={items}
			>
				<Badge theme="green" className="ml-xs">
					{items.reduce((acc: number, item: TItem) => (item.checked ? ++acc : acc), 0)}
				</Badge>
			</DropdownButton>
		</div>
	);
};`,
      },
    },
  },
};

export const Example = () => {
  const initialState = [
    { id: 1, label: 'Item one', checked: true },
    { id: 2, label: 'Item two', checked: true },
    { id: 3, label: 'Item three', checked: false },
  ];
  const [items, setItems] = React.useState(initialState);

  return (
    <div style={{ height: '200px' }}>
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
    </div>
  );
};
