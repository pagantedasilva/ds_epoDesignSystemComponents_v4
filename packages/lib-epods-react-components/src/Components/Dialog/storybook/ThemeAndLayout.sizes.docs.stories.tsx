import React, { useState } from 'react';
import { Dialog, DialogProps } from '..';
import { Button } from '../../Button';
import { DialogFooter } from '..';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Link } from '../../Link';
import { Paragraph } from '../../Typography';

export default {
  title: 'Overlays/Dialog/ThemeAndLayout/Sizes',
  component: Dialog,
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

const SizesExample = ({ header = 'Lorem ipsum dolor sit amet', size, ...args }: DialogProps) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open {size} dialog</Button>
      <Dialog
        icon="chat"
        kind="neutral"
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        header="Lorem ipsum dolor sit amet"
        size={size as any}
        {...args}
      >
        {/* <ModalHeader>Lorem ipsum dolor sit amet</ModalHeader> */}
        <Paragraph size={size as any}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Consequat nisi nunc turpis dictumst aliquet.
          Dignissim tortor nam duis cursus. Mauris vitae, enim aliquam arcu tempor diam enim sit. Accumsan, cursus in
          maecenas sit convallis.
        </Paragraph>
        <DialogFooter>
          <Button onClick={() => setIsOpen(false)} theme="secondary" className="mr-s" size={size as any}>
            Cancel
          </Button>
          <Button onClick={() => setIsOpen(false)} size={size as any}>
            Accept
          </Button>
        </DialogFooter>
      </Dialog>
    </>
  );
};

export const Sizes = () => {
  return (
    <div className="p-s">
      <div className="mr-m mb-m d-inline-block">
        <SizesExample size="mini" />
      </div>
      <div className="mr-m mb-m d-inline-block">
        <SizesExample size="compact" />
      </div>
      <div className="mr-m mb-m d-inline-block">
        <SizesExample size="default" />
      </div>
      <div className="mr-m mb-m d-inline-block">
        <SizesExample size="large" />
      </div>
    </div>
  );
};
