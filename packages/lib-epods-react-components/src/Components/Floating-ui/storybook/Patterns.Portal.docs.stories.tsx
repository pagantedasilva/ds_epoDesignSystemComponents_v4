import { Icon, FormControl, Input, Button } from '../..';
import { FloatingDropdownMenu } from '..';
import React, { useState } from 'react';
import { useStyletron } from 'styletron-react';
import { DecorativeDrawer, generateTagDrawerItems } from './utils/StorybookUtils';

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

export const PortalRendering = () => {
  const [css] = useStyletron();

  const Item = () => {
    const [value, setValue] = useState('Default');

    return (
      <div
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
      >
        <div>
          <div>
            <Icon icon="drawers_outline" />
            <div>Edit drawer label</div>
          </div>
          <div>Changes apply to this drawer</div>
          <FormControl
            caption="Optional help text"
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

  return (
    <div
      className={css({
        display: 'flex',
        flexDirection: 'row',
        gap: 'var(--epods--space-inset-l)',
        justifyContent: 'center',
      })}
    >
      <div className="d-flex align-items-center justify-content-center flex-column">
        <h4>Portal is enabled (default behavior)</h4>
        <DecorativeDrawer>
          <FloatingDropdownMenu
            items={generateTagDrawerItems(<Item />)}
            buttonComponent={
              <Button iconBefore="more_vert" size="default" aria-label="Edit" theme="tertiary-phantom" />
            }
            onClick={(selectedItem) => {
              console.log('selectedItem', selectedItem);
            }}
          />
        </DecorativeDrawer>
      </div>
      <div className="d-flex align-items-center justify-content-center flex-column">
        <h4>Portal is disabled</h4>
        <DecorativeDrawer>
          <FloatingDropdownMenu
            renderInPortal={false}
            items={generateTagDrawerItems(<Item />)}
            buttonComponent={
              <Button iconBefore="more_vert" size="default" aria-label="Edit" theme="tertiary-phantom" />
            }
            onClick={(selectedItem) => {
              console.log('selectedItem', selectedItem);
            }}
          />
        </DecorativeDrawer>
      </div>
    </div>
  );
};
