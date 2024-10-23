import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import React, { MouseEventHandler, ReactNode } from 'react';

export const ButtonWrap: React.FC<{ onClick?: MouseEventHandler; label?: string; children: ReactNode }> = ({
  onClick,
  label,
  children,
}) => {
  const [css] = useStyletron();
  if (onClick) {
    return (
      <button
        className={css({
          cursor: 'pointer !important',
          lineHeight: '0 !important',
          all: 'unset',
          ':focus': {
            boxShadow: '0 0 0 2px var(--epods--color-border-focus) !important',
            outline: 'transparent solid 2px !important',
          },
        })}
        aria-label={label}
        onClick={onClick}
      >
        {children}
      </button>
    );
  }
  return <>{children}</>;
};
