import React from 'react';
import { StatefulPopover, StatefulPopoverProps, Popover, PopoverProps } from '..';
import { Button } from '../../Button';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';
import { Paragraph } from '../../Typography';
export default {
  title: 'Overlays/Popover',
  component: StatefulPopover,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = ({
  placement = 'right',
  returnFocus,
  autoFocus,
  focusLock,
  ignoreBoundary = true,
  ...args
}: PopoverProps) => {
  const [isOpenPPG, setIsOpenPPG] = React.useState<boolean>(false);
  const spanRefPPG = React.useRef(null);
  return (
    <div className="d-flex" style={{ height: '260px', width: '100%', alignItems: 'center', justifyContent: 'center' }}>
      <Popover
        {...args}
        isOpen={isOpenPPG}
        returnFocus={returnFocus}
        autoFocus={autoFocus}
        focusLock={focusLock}
        placement={placement}
        onClickOutside={() => setIsOpenPPG(false)}
        onClick={() => setIsOpenPPG(!isOpenPPG)}
        onEsc={() => setIsOpenPPG(false)}
        mountNode={spanRefPPG.current}
        ignoreBoundary={ignoreBoundary}
        content={
          <div style={{ maxWidth: '250px' }}>
            <Paragraph size={args.size as any} className={args.inverted ? '' : 'text-inverted'}>
              Check the following link for more information:
            </Paragraph>
            <Button
              size={args.size as any}
              theme="tertiary"
              onClick={() => setIsOpenPPG(false)}
              iconBefore="open_in_new"
            >
              Open all notifications
            </Button>
          </div>
        }
      >
        <Button iconBefore="info" theme="tertiary-phantom" aria-label="Popover info button"></Button>
      </Popover>
      <br />
      <small ref={spanRefPPG} className=""></small>
    </div>
  );
};
