import React from 'react';
import { useState } from 'react';
import { FloatingDropdownMenu } from '../index';
import { useStyletron } from 'styletron-react';
import { Button, FormControl, Icon, Input } from '../..';
import { generateTagDrawerItems, DecorativeDrawer, containerStyles } from './utils/StorybookUtils';
import { offset, autoPlacement, flip } from '@floating-ui/dom';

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

export const Middleware = () => {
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

  return (
    <div className={css({ display: 'flex', flexDirection: 'row', gap: '4px' })}>
      <div className={css({ containerStyles })}>
        <p>1. Override middleware with 25px offset</p>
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
              {
                useFloatingOverrides: {
                  middleware: [offset(25)],
                },
              }
            }
          />
        </DecorativeDrawer>
      </div>
      <div className={css({ containerStyles })}>
        <p>2. Override middleware with autoPlacement</p>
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
              {
                useFloatingOverrides: {
                  middleware: [autoPlacement()],
                },
              }
            }
          />
        </DecorativeDrawer>
      </div>
      <div className={css({ containerStyles })}>
        <p>3. Override fallbackPlacements first "right", then "bottom" and finally "left"</p>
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
              {
                useFloatingOverrides: {
                  middleware: [flip({
                    fallbackPlacements: ['right', 'bottom', 'left'],
                  })],
                },
              }
            }
          />
        </DecorativeDrawer>
      </div>
    </div>
  );
};



