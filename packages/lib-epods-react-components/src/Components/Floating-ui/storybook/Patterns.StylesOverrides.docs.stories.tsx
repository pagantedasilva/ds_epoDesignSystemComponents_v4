import React from 'react';
import { useState } from 'react';
import { FloatingDropdownMenu } from '../index';
import { useStyletron } from 'styletron-react';
import { Button, FormControl, Icon, Input } from '../..';
import { generateTagDrawerItems, DecorativeDrawer, containerStyles } from './utils/StorybookUtils';

export default {
  title: 'Experimental/FloatingUI/Hooks',
  component: FloatingDropdownMenu,
  argTypes: {
    items: { table: { category: 'Content' } },
    buttonComponent: { table: { category: 'Content' } },
    onClick: { table: { category: 'Events' }, action: 'onClick' },
  },
  parameters: {
    docs: {
      source: {
        type: 'code',
      },
      description: {
        component: '',
      },
    },
  },
};

export const StylesOverrides = () => {
  const [css] = useStyletron();

  const ItemWithNoFocusManagement = () => {
    const inputRef = React.useRef<HTMLInputElement | null>(null);
    const [value, setValue] = useState('Default');

    return (
      <div
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
        className={css({ width: '400px' })}
      >
        <div>
          <Icon icon="drawers_outline" />
          <div>Edit drawer label</div>
        </div>
        <div>Changes apply to this drawer</div>
        <FormControl
          caption="Optional help text"
          error={() => console.log('error')}
          positive={true}
          disabled={false}
          warning={false}
          size={'default'}
          label={
            <>
              Input example <span className="regular">(optional)</span>
            </>
          }
        >
          <Input
            ref={inputRef}
            tabIndex={0}
            name="name"
            id="id-input"
            data-test="test"
            value={value}
            size={'default'}
            aria-label="Real label"
            warning={false}
            disabled={false}
            onChange={(e: any) => {
              setValue(e.target.value);
              console.log(inputRef);
            }}
          />
        </FormControl>
      </div>
    );
  };

  const itemsWithIndividualStyles = [
    {
      label: 'itemWrapperStyles (Parent)',
      itemStylesOverrides: {
        itemWrapperStyles: { backgroundColor: 'lightblue' },
      },
      subList: [
        {
          label: 'itemWrapperStyles',
          icon: 'folder',
          itemStylesOverrides: {
            itemWrapperStyles: { backgroundColor: 'lightblue' },
          },
        },
        {
          label: 'menuItemRootStyles',
          icon: 'folder',
          itemStylesOverrides: {
            menuItemRootStyles: { backgroundColor: 'lightblue' },
          },
        },
        {
          label: 'menuItemContentStyles',
          icon: 'folder',
          itemStylesOverrides: {
            menuItemContentStyles: { backgroundColor: 'lightblue' },
          },
        },
        {
          label: 'menuItemLabelStyles',
          icon: 'folder',
          itemStylesOverrides: {
            menuItemLabelStyles: { backgroundColor: 'lightblue' },
          },
        },
      ],
    },
    {
      label: 'ulStyles (Border in nested list)',
      itemStylesOverrides: {
        ulStyles: { border: '6px solid lightblue' },
      },
      icon: 'folder',

      subList: [
        {
          label: 'default item',
        },
        {
          label: 'default item',
        },
        {
          label: 'default item',
        },
        {
          label: 'default item',
        },
        {
          label: 'default item',
        },
        {
          label: 'default item',
        },
      ],
    },
  ];

  return (
    <div className={css({ display: 'flex', flexDirection: 'row', gap: '4px' })}>
      <div className={css({ containerStyles })}>
        <h4>1. Default styles</h4>
        <DecorativeDrawer>
          <FloatingDropdownMenu
            items={generateTagDrawerItems(<ItemWithNoFocusManagement />)}
            buttonComponent={
              <Button iconBefore="more_vert" size="default" aria-label="Edit" theme="tertiary-phantom" />
            }
            onClick={(selectedItem) => {
              console.log('selectedItem?.item.actionId', selectedItem?.item.actionId);
            }}
          />
        </DecorativeDrawer>
      </div>
      <div className={css({ containerStyles })}>
        <h4>2. Global styles overriden</h4>
        <DecorativeDrawer>
          <FloatingDropdownMenu
            items={generateTagDrawerItems(<ItemWithNoFocusManagement />)}
            buttonComponent={
              <Button iconBefore="more_vert" size="default" aria-label="Edit" theme="tertiary-phantom" />
            }
            onClick={(selectedItem) => {
              console.log('selectedItem?.item.actionId', selectedItem?.item.actionId);
            }}
            stylesOverrides={{ ulStyles: { maxWidth: '600px' }, menuItemLabelStyles: { backgroundColor: 'lightblue' } }}
          />
        </DecorativeDrawer>
      </div>
      <div className={css({ containerStyles })}>
        <h4>3. Individual styles overriden</h4>
        <DecorativeDrawer>
          <FloatingDropdownMenu
            items={itemsWithIndividualStyles}
            buttonComponent={
              <Button iconBefore="more_vert" size="default" aria-label="Edit" theme="tertiary-phantom" />
            }
            onClick={(selectedItem) => {
              console.log('selectedItem?.item.actionId', selectedItem?.item.actionId);
            }}
            // stylesOverrides={{ ulStyles: { maxWidth: '600px' }, menuItemLabelStyles: { backgroundColor: 'lightblue' } }}
          />
        </DecorativeDrawer>
      </div>
    </div>
  );
};
