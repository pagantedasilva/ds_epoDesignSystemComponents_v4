import React, { useState } from 'react';
import { Dialog, DialogProps } from '..';
import { Button } from '../../Button';
import { DialogFooter } from '../';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Link } from '../../Link';

export default {
  title: 'Drupal/Overlays/Dialog/DialogFooter',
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
      source: {
        type: 'code',
        code: `export const Example = () => {
	const [isOpen, setIsOpen] = useState(false);
	return (
		<div className="p-m" style={{ height: '250px' }}>
			<Button onClick={() => setIsOpen(true)}>Open dialog</Button>
			<Dialog header="Dialog header title" isOpen={isOpen} onClose={() => setIsOpen(false)}>
				<PlaceholderComponent />
				<DialogFooter>
					<Link as="button" onClick={() => setIsOpen(false)} className="mr-auto">
						Read more
					</Link>
					<Button onClick={() => setIsOpen(false)}>Next</Button>
				</DialogFooter>
			</Dialog>
		</div>
	);
};`,
      },
    },
  },
};

export const Example = () => {
  const [isOpenFooter, setIsOpenFooter] = useState(false);
  return (
    <div className="p-m" style={{ height: '250px' }}>
      <Button onClick={() => setIsOpenFooter(true)}>Open dialog</Button>
      <Dialog
        header="Dialog header title"
        isOpen={isOpenFooter}
        onClose={() => setIsOpenFooter(false)}
        autofocus={false}
        focusLock={false}
      >
        <PlaceholderComponent />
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
