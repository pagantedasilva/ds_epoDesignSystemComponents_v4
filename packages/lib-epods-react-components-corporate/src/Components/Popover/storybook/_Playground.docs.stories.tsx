import React from 'react';
import { Button } from '../../Button/index';
import { Popover } from '../index';
import { PopoverProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
  title: 'Information/Popover',
  component: Popover,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
};

export const PlaygroundLite = ({ ignoreBoundary = true, showCloseIcon = true, ...args }: PopoverProps) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const spanRef = React.useRef();

  return (
    <div className="d-flex" style={{ height: '500px', width: '100%', alignItems: 'center', justifyContent: 'center' }}>
      <Popover
        {...args}
        isOpen={isOpen}
        onClickOutside={() => setIsOpen(false)}
        onClick={() => setIsOpen(!isOpen)}
        onEsc={() => setIsOpen(false)}
        mountNode={spanRef.current}
        ignoreBoundary={ignoreBoundary}
        content={
          <div style={{ maxWidth: '250px' }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
            dolore magna aliqua.
          </div>
        }
        showCloseIcon={showCloseIcon}
        onCloseIconClick={() => setIsOpen(false)}
      >
        <Button iconBefore="info" theme="tertiary" aria-label="Popover info button">
          Open popover
        </Button>
      </Popover>
      <br />
      <small ref={spanRef}></small>
    </div>
  );
};
