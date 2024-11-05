import React, { useState } from 'react';
import { Dialog, DialogProps } from '..';
import { Button } from '../../Button';
import { DialogFooter } from '..';
import { Primary } from '@storybook/addon-docs';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Paragraph } from '../../Typography';

export default {
  title: 'Overlays/Dialog/Resizable',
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

export const CorporateDialog = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open dialog</Button>
      <Dialog
        icon="chat"
        kind="neutral"
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        header="Lorem ipsum dolor sit amet"
        layout={'auto'}
        overrides={{
          Dialog: {
            props: {
              className: 'resizable d-flex flex-column',
            },
          },
        }}
      >
        <div className="d-flex flex-column justify-content-between flex-grow-1">
          <Paragraph>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Consequat nisi nunc turpis dictumst aliquet.
            Dignissim tortor nam duis cursus. Mauris vitae, enim aliquam arcu tempor diam enim sit. Accumsan, cursus in
            maecenas sit convallis.
          </Paragraph>
          <DialogFooter>
            <Button onClick={() => setIsOpen(false)} theme="secondary" className="mr-s">
              Cancel
            </Button>
            <Button onClick={() => setIsOpen(false)}>Accept</Button>
          </DialogFooter>
        </div>
      </Dialog>
    </>
  );
};
