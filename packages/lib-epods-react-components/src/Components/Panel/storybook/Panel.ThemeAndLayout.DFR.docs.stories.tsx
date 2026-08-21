import React from 'react';

import { Panel } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs';
import { ContextMenu, ContextMenuItem, useContextMenu } from '../../Contextmenu';
import { Paragraph } from '../../Typography';

export default {
  title: 'Information/Panel/Theme and layout/DFR Header',
  component: Panel,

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

export const DFRHeader = () => {
  const [status, setStatus] = React.useState(false);
  const headerRef = React.useRef<HTMLHeadingElement>(null);

  const { menuProps, onContextMenu, visibleOnPosition } = useContextMenu({ onShow, onHide });

  function onShow() {
    console.log('Show');
  }
  function onHide() {
    console.log('Hide');
  }

  // Handlers are wired at the panel level because BaseWeb overrides the ones
  // passed through `header-props`.
  const openContextMenuAtHeader = () => {
    const rect = headerRef.current?.getBoundingClientRect();
    if (!rect) return;
    visibleOnPosition({ x: rect.left, y: rect.bottom });
  };

  const handleHeaderKeyDown = (e: Event & KeyboardEvent) => {
    if ((e.shiftKey && e.key === 'F10') || e.key === 'ContextMenu') {
      e.preventDefault();
      e.stopPropagation();
      openContextMenuAtHeader();
      return;
    }
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setStatus((prev) => !prev);
    }
  };

  return (
    <div className="p-m my-0" style={{ height: '300px', width: '500px' }}>
      <Paragraph size="compact" className="mb-m">
        The panel header is the interactive control. Open the context menu with a <strong>right-click</strong>, or from
        the keyboard with <strong>Shift+F10</strong> / the <strong>Menu</strong> key while the header is focused.{' '}
        <strong>Enter</strong> / <strong>Space</strong> expand and collapse the panel.
      </Paragraph>

      <Panel
        expanded={status}
        onClick={() => setStatus((prev) => !prev)}
        onKeyDown={(e) => handleHeaderKeyDown(e)}
        header-props={{
          'aria-haspopup': 'menu',
          onContextMenu,
        }}
        overrides={{
          Header: {
            style: {
              paddingTop: 'var(--epods--space-inset-s)',
              paddingBottom: 'var(--epods--space-inset-s)',
              backgroundColor: 'var(--epods--color-bg-active)',
            },
          },
        }}
        title={
          <>
            <h6 ref={headerRef} className={'d-flex justify-content-between align-items-center w-100 m-0'}>
              <div className="mr-l">
                PUBLICATION
                <br />
                CN102955658
              </div>
              <div className="flex-grow-1  mb-0">
                APPLICATION
                <br />
                CN20111246627
              </div>
              <div className="  mb-0">
                DATE
                <br />
                06.03.2013
              </div>
            </h6>
            <ContextMenu size={'default'} closeOnClick {...menuProps}>
              <ContextMenuItem>
                <Paragraph className="m-0" style={{ maxWidth: '300px' }} size="compact">
                  A context menu (also called contextual, shortcut, and pop up or pop-up menu) is a menu in a graphical
                  user interface (GUI) that appears upon user interaction, such as a right-click mouse operation.
                </Paragraph>
              </ContextMenuItem>
            </ContextMenu>
          </>
        }
      >
        Use this area to add text, images or videos.
      </Panel>
    </div>
  );
};
