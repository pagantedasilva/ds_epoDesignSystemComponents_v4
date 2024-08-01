import { Primary } from '@storybook/addon-docs';
import React, { MouseEvent } from 'react';
import { ContextMenu, ContextMenuItem, useContextMenu } from '..';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Button } from '../../Button';
export default {
  title: 'Overlays/ContextMenu/Variants/Random Position',
  component: ContextMenu,
  argTypes: {
    // -----------------------------------
    id: { table: { disable: true } },
    key: { table: { disable: true } },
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

export const RandomPosition = () => {
  const { menuProps, onContextMenu, visibleOnPosition } = useContextMenu({ onShow, onHide });
  function onShow() {
    console.log('Show');
  }
  function onHide() {
    console.log('Hide');
  }

  const setRandomPosition = (e: MouseEvent) => {
    e.stopPropagation();
    visibleOnPosition({ x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight });
  };

  return (
    <div style={{ height: '200px' }}>
      <Button onClick={setRandomPosition}>Set random position</Button>
      <ContextMenu {...menuProps} closeOnClick>
        <ContextMenuItem>
          <PlaceholderComponent className="m-m w-auto" />
        </ContextMenuItem>
      </ContextMenu>
    </div>
  );
};
