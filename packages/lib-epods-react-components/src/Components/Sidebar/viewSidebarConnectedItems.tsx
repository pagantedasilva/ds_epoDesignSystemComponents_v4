import { useStyletron } from 'baseui';
import React from 'react';

export const SidebarMultiItem = (props?: any) => {
  const [css] = useStyletron();
  return (
    <div
      data-testid='sidebar-multi-item'
      className={css({
        position: 'relative',
        ':before': {
          display: 'block',
          position: 'absolute',
          content: '" "',
          background: props.active ? 'var(--epods--color-bg-overlays)' : 'var(--epods--color-bg-secondary-active)', //: 'var(--epods--color-bg-inactive-boxes-disabled)',
          height: '100%',
          width: '4px',
          top: '0',
          left: '0',
          zIndex: '1',
        },
      })}
    >
      {props.children}
    </div>
  );
};
