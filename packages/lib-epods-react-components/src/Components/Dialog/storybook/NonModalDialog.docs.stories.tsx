import React, { useState } from 'react';
import { Dialog, DialogProps, DialogFooter } from '..';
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

export const Example = ({ header = 'Lorem ipsum dolor sit amet', ...args }: DialogProps) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open dialog</Button>
      <Dialog
        nonModal
        icon="chat"
        kind="neutral"
        isOpen={isOpen}
        onClose={() => {
          console.log('clcik on cross');
          setIsOpen(false);
        }}
        header="Lorem ipsum dolor sit amet"
        {...args}
      >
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
      </Dialog>
    </>
  );
};
