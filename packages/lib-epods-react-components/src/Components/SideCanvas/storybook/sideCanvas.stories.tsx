import React, { useState } from 'react';
import { SideCanvas, SideCanvasProps } from '..';
import { Button } from '../../Button';

export default {
  title: 'Components/SideCanvas/Basic Usage',
  component: SideCanvas,
  argTypes: {},
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: '',
      },
    },
  },
};

export const BasicUsage = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>Open SideCanvas</Button>
      <SideCanvas isOpen={isOpen} onClose={() => setIsOpen(false)} asOverlay width="300px">
        <p>Content of the SideCanvas</p>
        <Button onClick={() => setIsOpen(false)}>Close</Button>
      </SideCanvas>
    </div>
  );
};

export const FullscreenSideCanvas = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>Open Fullscreen SideCanvas</Button>
      <SideCanvas isOpen={isOpen} onClose={() => setIsOpen(false)} asOverlay fullHeight>
        <p>Fullscreen SideCanvas content</p>
        <Button onClick={() => setIsOpen(false)}>Close</Button>
      </SideCanvas>
    </div>
  );
};

export const CustomWidthSideCanvas = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>Open Custom Width SideCanvas</Button>
      <SideCanvas isOpen={isOpen} onClose={() => setIsOpen(false)} asOverlay width="500px">
        <p>SideCanvas with custom width</p>
        <Button onClick={() => setIsOpen(false)}>Close</Button>
      </SideCanvas>
    </div>
  );
};

export const InteractiveProps = (args) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>Toggle SideCanvas</Button>
      <SideCanvas {...args} isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <p>Interact with the SideCanvas props</p>
        <Button onClick={() => setIsOpen(false)}>Close</Button>
      </SideCanvas>
    </div>
  );
};

InteractiveProps.args = {
  asOverlay: true,
  anchorPosition: 'left',
  width: '300px',
  fullHeight: false,
};

InteractiveProps.argTypes = {
  anchorPosition: { control: 'select', options: ['left', 'right', 'top', 'bottom'] },
};
