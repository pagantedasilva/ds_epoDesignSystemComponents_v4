import React from 'react';
import { Dialog, DialogProps, DialogFooter, DialogBody } from '..';
import { Button } from '../../Button';
import { argTypes } from './config/argTypes';

export default {
  title: 'Overlays/Dialog',
  component: Dialog,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
};

export const PlaygroundLite = ({
  size,
  closeable,
  layout,
  headerEllipsis,
  icon,
  disableClearTooltip,
  autofocus,
  focusLock,
}: DialogProps) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="p-m" style={{ height: '250px' }}>
      <Button onClick={() => setIsOpen(true)}>Open dialog</Button>
      <Dialog
        header={
          <div className="d-flex justify-content-between align-items-center mr-l">
            <div>Dialog title</div>
            <Button theme="secondary">Edit</Button>
          </div>
        }
        icon={icon}
        isOpen={isOpen}
        closeable={closeable}
        size={size}
        autofocus={autofocus}
        focusLock={focusLock}
        layout={layout}
        headerEllipsis={headerEllipsis}
        onClose={() => setIsOpen(false)}
        disableClearTooltip={disableClearTooltip}
      >
        <DialogBody>
          Dialogs always appear centred on the screen over the backdrop shadow. If you don't need to block the
          background and require the user's attention, consider using notifications instead.
        </DialogBody>
        <DialogFooter className="gap-s">
          <Button theme="tertiary">Cancel</Button>
          <Button>Accept</Button>
        </DialogFooter>
      </Dialog>
    </div>
  );
};
