import React, { useState } from 'react';
import { Dialog, DialogProps } from '..';
import { Button } from '../../Button';
import { DialogFooter } from '..';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Link } from '../../Link';
import { DialogBody } from '../view';

export default {
  title: 'Overlays/Dialog/CorporateCompatibility/Corporate Basic',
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

export const CorporateBasic = () => {
  const [isOpenFooter, setIsOpenFooter] = useState(false);
  return (
    <div className="p-s">
      <Button onClick={() => setIsOpenFooter(true)}>Open dialog</Button>
      <Dialog
        header="Dialog header title"
        icon={() => null}
        isOpen={isOpenFooter}
        onClose={() => setIsOpenFooter(false)}
        autofocus={false}
        focusLock={false}
      >
        <DialogBody>
          <PlaceholderComponent />
        </DialogBody>
        <DialogFooter>
          <Link as="button" onClick={() => setIsOpenFooter(false)} className="mr-auto">
            Read more
          </Link>
          <Button onClick={() => setIsOpenFooter(false)}>Next</Button>
        </DialogFooter>
      </Dialog>
    </div>
  );
};
