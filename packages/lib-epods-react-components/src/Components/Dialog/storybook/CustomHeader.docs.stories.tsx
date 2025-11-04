import React, { useState } from 'react';
import { Dialog, DialogFooter } from '..';
import { Button } from '../../Button';
import { Paragraph } from '../../Typography';
import { DialogBody } from '..';
import { paddingSize } from '../../../Utilities/utils/Theming';

export default {
  title: 'Overlays/Dialog/Patterns',
  component: Dialog,
  id: 'dialog--custom-header',
};

export const CustomHeader = () => {
  const [isOpen, setIsOpen] = useState(false);

  const dialogPadding = paddingSize(
    'var(--epods--space-inset-s3)',
    'var(--epods--space-inset-s3)',
    'var(--epods--space-inset-s3)',
    'var(--epods--space-inset-s3)'
  );

  return (
    <div className="p-m" style={{ height: '250px' }}>
      <Button onClick={() => setIsOpen(true)}>Open dialog</Button>
      <Dialog
        icon="chat"
        kind="neutral"
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        header="Dialog header title"
        headerProps={{
          $style: {
            borderBottom: '1px solid color-mix(in srgb, var(--epods--color-border) 20%, transparent)',
            ...dialogPadding,
            paddingTop: 'var(--epods--space-inset-m2)',
          },
        }}
        overrides={{
          Dialog: {
            style: {
              padding: 0,
            },
          },
        }}
      >
        <DialogBody $style={dialogPadding}>
          <Paragraph>
            This dialog has a <b>custom header</b> with a horizontal line below the title to separate the sections.
          </Paragraph>
        </DialogBody>
        <DialogFooter
          $style={{
            display: 'flex',
            justifyContent: 'space-between',
            ...dialogPadding,
            margin: 0,
            borderTop: '1px solid color-mix(in srgb, var(--epods--color-border) 20%, transparent)',
          }}
        >
          <Button onClick={() => setIsOpen(false)} theme="secondary" className="mr-s">
            Cancel
          </Button>
          <Button onClick={() => setIsOpen(false)}>Send</Button>
        </DialogFooter>
      </Dialog>
    </div>
  );
};
