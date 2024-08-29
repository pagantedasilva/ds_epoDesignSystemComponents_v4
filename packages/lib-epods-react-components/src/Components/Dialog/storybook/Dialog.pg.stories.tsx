import React, { useState } from 'react';
import { Dialog, DialogProps } from '..';
import { Button } from '../../Button';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Paragraph } from '../../Typography';

export default {
  title: 'Drupal/Overlays/Dialog',
  component: Dialog,
  argTypes: {
    header: {
      table: { category: 'Content' },
      defaultValue: 'Dialog title',
      control: { type: 'text' },
    },
    icon: { table: { category: 'Content' }, defaultValue: 'chat_bubble' },
    headerEllipsis: { table: { category: 'Content' } },
    hideHeader: { table: { category: 'Content' } },
    kind: { table: { category: 'Content' } },
    children: { table: { disable: true } },
    closeable: { table: { category: 'Content' } },
    size: {
      table: { category: 'Content' },
      control: { type: 'select', options: ['mini', 'compact', 'default', 'large'] },
      defaultValue: 'default',
    },
    layout: {
      table: { category: 'Content' },
      control: { type: 'select', options: ['default', 'full', 'auto'] },
      defaultValue: 'default',
      options: ['default', 'full', 'auto'],
    },
    isOpen: { table: { disable: true } },
    mountNode: { table: { disable: true } },
    animate: { table: { disable: true } },
    autofocus: { table: { disable: true } },
    focusLock: { table: { disable: true } },
    onClose: { table: { disable: true } },
    role: { table: { disable: true } },
    unstable_ModalBackdropScroll: { table: { disable: true } },
    // -----------------------------------
    id: { table: { disable: true } },
    ref: { table: { disable: true } },
    className: { table: { disable: true } },
    'root-ref': { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } },
    name: { table: { disable: true } },
    tabIndex: { table: { disable: true } },
    'input-props': { table: { disable: true } },
  },
  parameters: {
    epo: 'drupal-playground',
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
          <ArgsTable story={PRIMARY_STORY} />
        </div>
      ),
    },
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
}: DialogProps) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="p-m" style={{ height: '250px' }}>
      <Button onClick={() => setIsOpen(true)}>Open dialog</Button>
      <Dialog
        header={header}
        kind={kind}
        icon={icon}
        isOpen={isOpen}
        closeable={closeable}
        size={size}
        autofocus={false}
        focusLock={false}
        layout={layout}
        hideHeader={hideHeader}
        headerEllipsis={headerEllipsis}
        onClose={() => setIsOpen(false)}
      >
        {/* <PlaceholderComponent /> */}
        <Paragraph size={size as any} className="mt-m">
          Dialogs always appear centred on the screen over the backdrop shadow. If you don't need to block the
          background and require the user's attention, consider using notifications instead.
        </Paragraph>
      </Dialog>
    </div>
  );
};
