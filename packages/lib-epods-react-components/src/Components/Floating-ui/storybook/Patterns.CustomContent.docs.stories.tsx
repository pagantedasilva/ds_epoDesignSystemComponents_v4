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

  const ItemWithDefaultFocus = () => {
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
            <div
              className={css({
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              })}
            >
              <Input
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
              <Input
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
              <div
                className={css({
                  display: 'flex',
                  gap: '6px',
                })}
              >
                <Button size="default" aria-label="Edit">
                  Save
                </Button>
                <Button size="default" aria-label="Edit">
                  Cancel
                </Button>
              </div>
            </div>
          </FormControl>
        </div>
      </div>
    );
  };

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

  const ItemWithCircularFocus = () => {
    const inputRef = React.useRef<HTMLInputElement | null>(null);
    const containerRef = React.useRef<HTMLDivElement | null>(null);
    const [value, setValue] = React.useState('Default');

    const handleKeyDown = (event: React.KeyboardEvent) => {
      if (event.key !== 'Tab') return;

      const focusableElements = Array.from(
        containerRef.current?.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        ) || []
      );

      if (focusableElements.length === 0) return;

      const firstElement = focusableElements[0] as HTMLElement;
      const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    return (
      <div
        ref={containerRef}
        onKeyDown={handleKeyDown}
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
            <div
              className={css({
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              })}
            >
              <Input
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
              <Input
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
              <div
                className={css({
                  display: 'flex',
                  gap: '6px',
                })}
              >
                <Button size="default" aria-label="Edit">
                  Save
                </Button>
                <Button size="default" aria-label="Edit">
                  Cancel
                </Button>
              </div>
            </div>
          </FormControl>
        </div>
      </div>
    );
  };

  const [closeEvent, setCloseEvent] = React.useState(null);

  const ItemWithCallToClose = () => {
    return (
      <div
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
        onKeyDown={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
        className={css({ display: 'flex', flexDirection: 'column', gap: '4px' })}
      >
        <Button
          size="default"
          aria-label="Edit"
          onClick={(e) => {
            setCloseEvent(e);
          }}
          onKeyDown={(e) => {
            setCloseEvent(e as any);
          }}
        >
          Close via callToClose prop
        </Button>
        <Button size="default" aria-label="Edit">
          Button with no call to close
        </Button>
      </div>
    );
  };

  return (
    <div className={css({ display: 'flex', flexDirection: 'row', gap: '4px' })}>
      <div className={css(containerStyles)}>
        <h4>1. No focus managment (Default FloatingUI behavior)</h4>
        <DecorativeDrawer>
          <FloatingDropdownMenu
            items={generateTagDrawerItems(<ItemWithDefaultFocus />)}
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
        <h4>2. Setting the focus programatically via useEffect</h4>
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
      <div className={css(containerStyles)}>
        <h4>3. Circular focus on input</h4>
        <DecorativeDrawer>
          <FloatingDropdownMenu
            items={generateTagDrawerItems(<ItemWithCircularFocus />)}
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
        <h4>4. Close on external event</h4>
        <DecorativeDrawer>
          <FloatingDropdownMenu
            items={generateTagDrawerItems(<ItemWithCallToClose />)}
            buttonComponent={
              <Button iconBefore="more_vert" size="default" aria-label="Edit" theme="tertiary-phantom" />
            }
            onClick={(selectedItem) => {
              alert('element Clicked');
              console.log('selectedItem?.item.actionId', selectedItem?.item.actionId);
            }}
            callToClose={closeEvent}
          />
        </DecorativeDrawer>
      </div>
    </div>
  );
};
