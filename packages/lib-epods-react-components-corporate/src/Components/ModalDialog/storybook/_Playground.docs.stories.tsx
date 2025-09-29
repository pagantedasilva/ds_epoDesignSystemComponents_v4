import React from 'react';
import { ModalDialog, ModalFooter, ModalBody } from '..';
import { ModalDialogProps } from '../types';
import { Button } from '../../Button';
import { argTypes } from './config/argTypes';

export default {
  title: 'Overlays/ModalDialog',
  component: ModalDialog,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
};

export const PlaygroundLite = ({
  size,
  closeable,
  layout,
  icon,
  disableClearTooltip,
  focusLock,
  displayHeaderIcon,
}: ModalDialogProps) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="p-m" style={{ height: '250px' }}>
      <Button onClick={() => setIsOpen(true)}>Open dialog</Button>
      <ModalDialog
        header={
          <div className="d-flex justify-content-between align-items-center gap-xs2 mr-xl">
            <div className="mr-m text-break">Dialog title</div>
            <Button theme="secondary" iconBefore="mode_edit">
              Edit
            </Button>
          </div>
        }
        icon={icon}
        isOpen={isOpen}
        closeable={closeable}
        size={size}
        focusLock={focusLock}
        layout={layout}
        onClose={() => setIsOpen(false)}
        disableClearTooltip={disableClearTooltip}
        displayHeaderIcon={displayHeaderIcon}
      >
        <ModalBody>
          Dialogs always appear centred on the screen over the backdrop shadow. If you don't need to block the
          background and require the user's attention, consider using notifications instead. Dialogs always appear
          centred on the screen over the backdrop shadow. If you don't need to block the background and require the
          user's attention, consider using notifications instead.
        </ModalBody>
        <ModalFooter className="gap-xs2">
          <Button theme="tertiary">Cancel</Button>
          <Button>Accept</Button>
        </ModalFooter>
      </ModalDialog>
    </div>
  );
};
