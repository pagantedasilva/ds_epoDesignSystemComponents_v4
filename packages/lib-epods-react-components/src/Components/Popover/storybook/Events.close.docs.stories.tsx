import React from 'react';
import { Popover, StatefulPopover, StatefulPopoverProps } from '..';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs/blocks';
import { PopoverProps } from '..';
import { Button } from '../../Button';
export default {
  title: 'Overlays/Popover/Events/Closing Button',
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

export const ClosingButton = (args: StatefulPopoverProps) => {
  return (
    <p>
      <StatefulPopover
        placement="right"
        dismissOnEsc={true}
        dismissOnClickOutside={true}
        content={({ close }) => (
          <div style={{ maxWidth: '350px' }}>
            <p>
              Content render prop is passed a <code>close()</code> callback so it you can manually trigger popover close
              from within
            </p>
            <Button theme="tertiary" onClick={close}>
              Close
            </Button>
          </div>
        )}
      >
        <Button theme="tertiary">Stateful popover example</Button>
      </StatefulPopover>
    </p>
  );
};
