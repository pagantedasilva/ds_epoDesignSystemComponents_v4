import React, { useState } from 'react';
import { Dialog, DialogProps } from '..';
import { Button } from '../../Button';
import { DialogFooter } from '../';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

export default {
  title: 'Drupal/Overlays/Dialog/Rerender',
  component: Dialog,
  parameters: {
    epo: 'drupal-playground',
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

export const Example = ({ header = 'Dialog title', ...args }: DialogProps) => {
  const [isOpenRenderer, setIsOpenRenderer] = useState(false);
  return (
    <div className="p-m" style={{ height: '250px' }}>
      <Button onClick={() => setIsOpenRenderer(true)}>Open dialog</Button>
      <Dialog header={header} isOpen={isOpenRenderer} onClose={() => setIsOpenRenderer(false)}>
        <PlaceholderComponent />
        <DialogFooter>
          <Button theme="tertiary" className="mr-auto">
            More info...
          </Button>
          <Button onClick={() => setIsOpenRenderer(false)} theme="secondary" className="mr-s">
            Cancel
          </Button>
          <Button onClick={() => setIsOpenRenderer(false)}>Accept</Button>
        </DialogFooter>
      </Dialog>
    </div>
  );
};
