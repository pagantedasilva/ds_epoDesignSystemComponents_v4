import React from 'react';
import { useState } from 'react';
import { FloatingDropdownMenu } from '../index';
import { useStyletron } from 'styletron-react';
import { Button, FormControl, Icon, Input } from '../..';
import { generateTagDrawerItems, DecorativeDrawer, containerStyles } from './utils/StorybookUtils';
import { UseTypeaheadProps } from '@floating-ui/react';

export default {
  title: 'Experimental/FloatingUI/Patterns',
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

export const CustomContent = () => {
  const [css] = useStyletron();

  const ItemWithUseEffect = () => {
    React.useEffect(() => {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 1);
    }, []);

    const inputRef = React.useRef<HTMLInputElement | null>(null);
    const [value, setValue] = useState('Default');

    return (
      <div
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
      >
        <div onMouseDown={() => console.log('test')}>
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
              }}
            />
          </FormControl>
        </div>
      </div>
    );
  };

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
      <div className={css(containerStyles)}>
        <h4>2. No focus managment (default FloatingUI behavior)</h4>
        <DecorativeDrawer>
          <FloatingDropdownMenu
            items={generateTagDrawerItems(<ItemWithNoFocusManagement />)}
            buttonComponent={
              <Button iconBefore="more_vert" size="default" aria-label="Edit" theme="tertiary-phantom" />
            }
            onClick={(selectedItem) => {
              alert('element Clicked');
              console.log('selectedItem?.item.actionId', selectedItem?.item.actionId);
            }}
          />
        </DecorativeDrawer>
      </div>
      <div className={css(containerStyles)}>
        <h4>3. Setting the focus programatically via useEffect</h4>
        <DecorativeDrawer>
          <FloatingDropdownMenu
            items={generateTagDrawerItems(<ItemWithUseEffect />)}
            buttonComponent={
              <Button iconBefore="more_vert" size="default" aria-label="Edit" theme="tertiary-phantom" />
            }
            onClick={(selectedItem) => {
              alert('element Clicked');
              console.log('selectedItem?.item.actionId', selectedItem?.item.actionId);
            }}
            overrides={{
              useTypeaheadOverrides: { enabled: false } as UseTypeaheadProps, // Necessary for allow keyboard events on the input component
            }}
          />
        </DecorativeDrawer>
      </div>
    </div>
  );
};
