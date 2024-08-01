import { Primary } from '@storybook/addon-docs';
import React, { useState } from 'react';
import { ContextMenu, ContextMenuItem, ContextMenuProps, useContextMenu } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { List } from '../../List';
export default {
  title: 'Overlays/ContextMenu/Patterns/List Component',
  component: ContextMenu,
  argTypes: {
    // -----------------------------------
    id: { table: { disable: true } },
    key: { table: { disable: true } },
    ref: { table: { disable: true } },
    className: { table: { disable: true } },
    'root-ref': { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } },
    name: { table: { disable: true } },
    tabIndex: { table: { disable: true } },
    'input-props': { table: { disable: true } },
    size: {
      table: { category: 'Theme and layout' },
      control: {
        type: 'select',
        options: ['mini', 'compact', 'default', 'large'],
      },
      defaultValue: 'default',
    },
  },
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
    },
  },
};

export const ListComponent = ({ size, ...args }: ContextMenuProps) => {
  const { menuProps, onContextMenu } = useContextMenu({ onShow, onHide });
  const props = { ...menuProps, size };
  const customRef = React.useRef<HTMLElement | null>(null);
  function onShow() {
    console.log('Show');
    customRef && customRef.current && customRef.current.focus();
  }
  function onHide() {
    console.log('Hide');
  }

  const SECOND_CHILD = [
    { label: 'You have to update the style' },
    { label: '..and then the overrides props' },
    { label: 'with a custom component' },
  ];

  const FIRST_CHILD = [
    { label: 'You have to update the style', icon: 'mode_edit', subList: SECOND_CHILD },
    { label: 'with a custom component', icon: false },
  ];

  const items = [
    { label: 'Nested item One', icon: 'mode_edit', subList: FIRST_CHILD },
    { label: 'Nested item Two', icon: 'mode_edit', subList: SECOND_CHILD },
    { label: 'Nested item Three', icon: 'mode_edit' },
  ];
  const [toastKey, setToastKey] = useState<any>('');

  return (
    <div style={{ height: '300px' }}>
      <h4 onContextMenu={onContextMenu} role="button" tabIndex={0}>
        Right-click to see the menu
      </h4>
      <hr />
      <p>
        <b>Selected item: </b> {toastKey}{' '}
      </p>

      <ContextMenu {...props} closeOnClick className="p-0">
        <ContextMenuItem>
          <List
            ref={customRef}
            size={props.size as any}
            styleListContainer={{ width: '250px' }}
            items={items}
            onItemSelect={(item: any) => {
              setToastKey(item.item.label);
            }}
          />
        </ContextMenuItem>
      </ContextMenu>
    </div>
  );
};
