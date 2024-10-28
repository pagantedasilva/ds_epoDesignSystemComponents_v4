import { useStyletron, StyleObject } from '../../../Themes';
import React, { MouseEventHandler, ReactNode } from 'react';

const styles = {
  cursor: 'pointer !important',
  lineHeight: '0 !important',
  all: 'unset',
  ':focus': {
    boxShadow: '0 0 0 2px var(--epods--color-border-focus) !important',
    outline: 'transparent solid 2px !important',
  },
} as StyleObject;

export const ButtonWrap: React.FC<{ onClick?: MouseEventHandler; label?: string; children: ReactNode }> = ({
  onClick,
  label,
  children,
}) => {
  const [css] = useStyletron();

  return onClick ? (
    <button className={css(styles)} aria-label={label} onClick={onClick}>
      {children}
    </button>
  ) : (
    <>{children}</>
  );
};
