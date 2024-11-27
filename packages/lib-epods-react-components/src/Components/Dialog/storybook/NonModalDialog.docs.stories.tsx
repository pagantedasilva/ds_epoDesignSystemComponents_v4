import React, { useState } from 'react';
import { Dialog, DialogFooter } from '..';
import { Button } from '../../Button';
import { Primary } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Paragraph } from '../../Typography';

export default {
  title: 'Overlays/Dialog/NonModalDialog',
  component: Dialog,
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

export const Example = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setIsOpen(!isOpen)}>{isOpen ? 'Close' : 'Open'} dialog</Button>
      <Dialog
        isModal={false}
        icon="chat"
        kind="neutral"
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        header="Dialog header title"
      >
        <Paragraph>
          This is a <strong>non-modal dialog</strong>. You can interact with elements outside this dialog while it
          remains open. Try clicking on buttons within the same frame to see how it works.
        </Paragraph>
        <DialogFooter>
          <Button onClick={() => setIsOpen(false)} theme="secondary" className="mr-s">
            Cancel
          </Button>
          <Button onClick={() => setIsOpen(false)}>Accept</Button>
        </DialogFooter>
      </Dialog>
    </>
  );
};
