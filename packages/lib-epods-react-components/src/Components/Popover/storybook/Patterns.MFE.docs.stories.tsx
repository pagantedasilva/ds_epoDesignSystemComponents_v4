import { Primary } from '@storybook/addon-docs/blocks';
import React from 'react';
import { useStyletron } from 'styletron-react';
import { Popover, PopoverProps } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Button } from '../../Button';
import { FormControl } from '../../Form-control';
import { Input } from '../../Input';
export default {
  title: 'Overlays/Popover/Patterns/MFE Usage',
  component: Popover,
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

export const MFEUsage = (args: PopoverProps) => {
  const [inputValue, setInputValue] = React.useState('Default');
  const [useCss] = useStyletron();
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div style={{ width: '400px' }}>
      <Popover
        onClick={() => {
          setIsOpen(!isOpen);
        }}
        onClickOutside={() => {
          setIsOpen(false);
        }}
        isOpen={isOpen}
        placement="bottom"
        size="large"
        content={
          <div>
            <p>Popover Content:</p>
            <FormControl
              caption={
                <span className={useCss({ color: 'var(--epods--popover-text) !important' })}>Optional help text</span>
              }
              label={
                <span className={useCss({ color: 'var(--epods--popover-text) !important' })}>
                  Input example (optional)
                </span>
              }
              className={useCss({ color: 'var(--epods--popover-text) !important' })}
            >
              <Input
                tabIndex={0}
                name="name"
                id="id-input"
                data-test="test"
                value={inputValue}
                aria-label="Real label"
                onChange={(e) => {
                  setInputValue(e.target.value);
                }}
                className="w-auto"
              />
            </FormControl>
            <Button
              style={{ margin: 'var(--epods--space-inset-m) 0' }}
              onClick={() => {
                setIsOpen(false);
              }}
            >
              Close the popover
            </Button>
            <p>
              <Button
                style={{ padding: 'var(--epods--space-inset-m)' }}
                onMouseEnter={() => alert('Triggered on hover')}
              >
                Triggered on hover
              </Button>
            </p>
          </div>
        }
      >
        <Button>Open</Button>
      </Popover>
    </div>
  );
};
