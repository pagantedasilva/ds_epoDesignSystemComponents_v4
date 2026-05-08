/**
 * Figma Code Connect mapping for Dialog component
 *
 * Connected to: UI-kit-v4 Dialog component
 * Figma URL: https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=776-24937&t=C26OyOVYCOBPPGHv-0
 *
 * | prop           | comment                                          |
 * |----------------|--------------------------------------------------|
 * | kind           | Missing in Figma but is present in code.         |
 * | headerEllipsis | Missing in Figma but is present in code.         |
 */

import React from 'react';
import { figma } from '@figma/code-connect';
import { Dialog, DialogBody, DialogFooter } from './index';
import { Button } from '../Button/index';

figma.connect(Dialog, 'https://www.figma.com/design/KRK4WtwAS1NDOnHg1E3wU4/UI-kit-v4?node-id=772-13706', {
  imports: [
    "import { Dialog, DialogBody, DialogFooter } from '@epo/epods-react-components/lib/Components/Dialog'",
    "import { Button } from '@epo/epods-react-components/lib/Components/Button'",
  ],
  props: {
    hideHeader: figma.boolean('hasTitle', {
      true: false,
      false: true,
    }),
    size: figma.enum('size', {
      mini: 'mini',
      compact: 'compact',
      default: 'default',
    }),

    header: figma.string('Title.text'),
    icon: figma.boolean('Title.hasIcon', {
      true: figma.instance('TitleIcon'),
      false: undefined,
    }),
    displayHeaderIcon: figma.boolean('Title.hasIcon'),
    content: figma.string('Text.content'),
    hasSideActions: figma.boolean('Actions.hasSideActions'),
    tertiaryAction: figma.nestedProps('Actions.TertiaryAction', {
      theme: figma.enum('type', {
        tertiary: 'tertiary',
      }),
      text: figma.string('text'),
      size: figma.enum('size', {
        mini: 'mini',
        compact: 'compact',
        default: 'default',
      }),
    }),
    secondaryAction: figma.nestedProps('Actions.SecondaryAction', {
      theme: figma.enum('type', {
        secondary: 'secondary',
      }),
      text: figma.string('text'),
      size: figma.enum('size', {
        mini: 'mini',
        compact: 'compact',
        default: 'default',
      }),
    }),
    primaryAction: figma.nestedProps('Actions.PrimaryAction', {
      theme: figma.enum('type', {
        primary: 'primary',
      }),
      text: figma.string('text'),
      size: figma.enum('size', {
        mini: 'mini',
        compact: 'compact',
        default: 'default',
      }),
    }),
  },
  example: ({
    size,
    header,
    icon,
    content,
    hideHeader,
    displayHeaderIcon,
    hasSideActions,
    tertiaryAction,
    secondaryAction,
    primaryAction,
  }) => {
    return (
      <Dialog
        isOpen={true}
        onClose={() => {}}
        size={size}
        header={header}
        icon={displayHeaderIcon ? icon : undefined}
        hideHeader={hideHeader}
        displayHeaderIcon={displayHeaderIcon}
      >
        <DialogBody>{content}</DialogBody>
        <DialogFooter>
          {hasSideActions && (
            <Button theme={tertiaryAction.theme} size={tertiaryAction.size}>
              {tertiaryAction.text}
            </Button>
          )}
          <Button theme={secondaryAction.theme} size={secondaryAction.size}>
            {secondaryAction.text}
          </Button>
          <Button theme={primaryAction.theme} size={primaryAction.size}>
            {primaryAction.text}
          </Button>
        </DialogFooter>
      </Dialog>
    );
  },
});
