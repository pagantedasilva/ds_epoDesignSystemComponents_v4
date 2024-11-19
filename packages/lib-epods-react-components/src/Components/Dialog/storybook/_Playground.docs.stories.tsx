import React, { useState } from 'react';
import { Dialog, DialogProps } from '..';
import { Button } from '../../Button';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { Paragraph } from '../../Typography';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { argTypes } from './config/argTypes';

export default {
  title: 'Overlays/Dialog',
  component: Dialog,
  args: {
    story: 'prod',
  },
  argTypes: argTypes,
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = ({
  header = 'Dialog title',
  size,
  closeable,
  layout,
  kind,
  hideHeader,
  headerEllipsis,
  icon,
  disableClearTooltip,
  isDraggable,
  displayHeaderIcon,
  nonModal,
}: DialogProps & { nonModal: boolean }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="p-m" style={{ height: '250px' }}>
      <Button onClick={() => setIsOpen(true)}>Open dialog</Button>
      <Dialog
        nonModal={nonModal}
        header={header}
        kind={kind}
        icon={icon}
        isOpen={isOpen}
        closeable={closeable}
        size={size}
        isDraggable={isDraggable}
        displayHeaderIcon={displayHeaderIcon}
        autofocus={false}
        focusLock={false}
        layout={layout}
        hideHeader={hideHeader}
        headerEllipsis={headerEllipsis}
        onClose={() => setIsOpen(false)}
        disableClearTooltip={disableClearTooltip}
      >
        <Paragraph size={size as any} className="m-0">
          Dialogs always appear centred on the screen over the backdrop shadow. If you don't need to block the
          background and require the user's attention, consider using notifications instead.
        </Paragraph>
      </Dialog>
    </div>
  );
};
