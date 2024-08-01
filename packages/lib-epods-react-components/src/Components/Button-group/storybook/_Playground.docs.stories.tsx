import React from 'react';

import { Button, TButton } from '../../Button';

import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { ButtonGroup, ButtonGroupProps } from '..';
import { argTypes } from './config/argTypes';
import { DropdownButton } from '../../Dropdown-button';
import { Badge } from '../../Badge';
import { TItem } from '../../Dropdown-button/types';
import { Popover, StatefulPopover } from '../../Popover';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';

export default {
  title: 'Basics/ButtonGroup',
  component: ButtonGroup,
  args: {
    story: 'prod',
  },
  argTypes: argTypes,
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = (args: ButtonGroupProps) => {
  const [selected, setSelected] = React.useState<any>([2]);
  const initialState = [
    { id: 1, label: 'Item one', checked: true },
    { id: 2, label: 'Item two', checked: true },
    { id: 3, label: 'Item three', checked: false },
    { id: 4, label: 'Item four', checked: true },
  ];
  const [items, setItems] = React.useState(initialState);

  const onClickHandle = (_event, index) => {
    if (index >= 0) {
      setSelected(index);
    }
  };

  const WithPopover = ({ ...args }: any) => {
    const [isOpenPopover, setIsOpenPopover] = React.useState<boolean>(false);
    const spanRefPopover = React.useRef<any>(null);
    return (
      <>
        <span ref={spanRefPopover}>
          <Popover
            isOpen={isOpenPopover}
            content={<PlaceholderComponent />}
            inverted
            ignoreBoundary
            placement="bottomRight"
            onClickOutside={() => setIsOpenPopover(false)}
            onClick={() => setIsOpenPopover(!isOpenPopover)}
            onEsc={() => setIsOpenPopover(false)}
            mountNode={spanRefPopover.current}
          >
            <Button {...args}></Button>
          </Popover>
        </span>
      </>
    );
  };

  return (
    <div className="p-s" style={{ height: '250px' }}>
      <ButtonGroup {...args} id="id-group" aria-label="ButtonGroup" onClick={onClickHandle} selected={selected}>
        <TButton
          tooltip={{
            content: 'Go to applications',
            placement: 'bottomLeft',
          }}
          iconBefore="apps"
          aria-label="Apps"
        ></TButton>
        <Button>Manager</Button>
        <Button iconBefore="pin">Favorites</Button>
        <DropdownButton
          icon="mode_edit"
          multiselect
          ignoreBoundary
          styleListContainer={{
            width: '220px',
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
          <Badge theme="green" className="ml-xs" size={args.size}>
            {items.reduce((acc: number, item: TItem) => (item.checked ? ++acc : acc), 0)}
          </Badge>
        </DropdownButton>
        <WithPopover iconAfter="tune">Options</WithPopover>
      </ButtonGroup>
    </div>
  );
};
