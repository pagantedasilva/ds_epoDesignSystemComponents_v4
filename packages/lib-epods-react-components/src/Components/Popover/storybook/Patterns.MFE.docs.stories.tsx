import React from 'react';
import { Popover, StatefulPopover, StatefulPopoverProps } from '..';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs/blocks';
import { PopoverProps } from '..';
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
      source: {
        type: 'code',
        code: `export const Example = ({
	placement = 'right',
	initialState = { isOpen: false },
	dismissOnEsc = true,
	dismissOnClickOutside = true,
	ignoreBoundary = true,
	...args }: StatefulPopoverProps) => {
	return (
		<div style={{ height: "70px" }} className="mt-m">
			<StatefulPopover
				initialState={initialState}
				dismissOnEsc={dismissOnEsc}
				dismissOnClickOutside={dismissOnClickOutside}
				ignoreBoundary={ignoreBoundary}
				content={
					<PlaceholderComponent />
				}>
				<span className={"text-bold"}>
					Always open
				</span>
			</StatefulPopover>
		</div>
	);
}`,
      },
    },
  },
};

export const MFEUsage = (args: PopoverProps) => {
  const [inputValue, setInputValue] = React.useState('Default');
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
              caption={<span className="text-inverted">Optional help text</span>}
              label={<span className="text-inverted">Input example (optional)</span>}
              className="text-inverted"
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
