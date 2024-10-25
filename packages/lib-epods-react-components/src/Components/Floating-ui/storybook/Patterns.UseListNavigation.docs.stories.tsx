import React from 'react';
import { useState } from 'react';
import { FloatingDropdownMenu } from '../index';
import { useStyletron } from 'styletron-react';
import { Button, FormControl, Icon, Input } from '../..';
import { generateTagDrawerItems, DecorativeDrawer } from './utils/StorybookUtils';
import { UseListNavigationProps } from '@floating-ui/react';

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

export const UseListNavigation = () => {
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

  const containerStyles = {
    maxWidth: '280px',
    height: '180px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  }

  return (
    <div className={css({ display: 'flex', flexDirection: 'row', gap: '4px' })}>
      <div className={css({ containerStyles })}>
        <h4>1. Default open with right arrow</h4>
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
        <h4>2. Only open on Enter key</h4>
        <DecorativeDrawer>
          <FloatingDropdownMenu
            items={generateTagDrawerItems(<ItemWithNoFocusManagement />)}
            buttonComponent={
              <Button iconBefore="more_vert" size="default" aria-label="Edit" theme="tertiary-phantom" />
            }
            onClick={(selectedItem) => {
              console.log('selectedItem?.item.actionId', selectedItem?.item.actionId);
            }}
            overrides={
              { useListNavigationOverrides: { openOnArrowKeyDown: false } as UseListNavigationProps }
            }
          />
        </DecorativeDrawer>
      </div>
      <div className={css({ containerStyles })}>
        <h4>3. Loop items</h4>
        <DecorativeDrawer>
          <FloatingDropdownMenu
            items={generateTagDrawerItems(<ItemWithNoFocusManagement />)}
            buttonComponent={
              <Button iconBefore="more_vert" size="default" aria-label="Edit" theme="tertiary-phantom" />
            }
            onClick={(selectedItem) => {
              console.log('selectedItem?.item.actionId', selectedItem?.item.actionId);
            }}
            overrides={
              { useListNavigationOverrides: { loop: true } as UseListNavigationProps }
            }
          />
        </DecorativeDrawer>
      </div>
    </div>
  );
};



