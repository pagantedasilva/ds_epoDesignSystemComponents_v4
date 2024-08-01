import React, { useRef, useEffect, useState } from 'react';
import { Button } from '@epo/epods-react-components/lib/Components/Button';
import { useStyletron } from 'baseui';
import * as styles from './PanelResizerHandle.styles';

interface PanelResizerHandleProps {
  type: 'vertical' | 'horizontal';
  onStartResizing: React.MouseEventHandler<HTMLDivElement>;
  handleResizeToggle:
    | (React.MouseEventHandler<HTMLButtonElement> & ((a: React.SyntheticEvent<HTMLButtonElement, Event>) => unknown))
    | undefined;
  isCollapsed: boolean;
}

export const PanelResizerHandle = (props: PanelResizerHandleProps) => {
  const [css] = useStyletron();

  const { type, onStartResizing, handleResizeToggle, isCollapsed } = props;

  return (
    <div className={css(type === 'vertical' ? styles.panelContainerVertical : styles.panelContainerHorizontal)}>
      <div
        onMouseDown={onStartResizing}
        className={css(type === 'vertical' ? styles.panelDragZoneVertical : styles.panelDragZoneHorizontal)}
      >
        <div className={css(styles.buttonContainer)}>
          <Button
            theme="primary"
            shape="square"
            size="mini"
            overrides={{
              BaseButton: {
                style: styles.buttonOverride,
              },
            }}
            onClick={handleResizeToggle}
            onMouseDown={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            data-testid={'test-drawner-button'}
          >
            {isCollapsed ? '🢐' : '🢒'}
          </Button>
        </div>
      </div>
    </div>
  );
};
