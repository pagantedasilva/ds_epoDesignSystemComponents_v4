import React, { forwardRef } from 'react';
import { useStyletron } from 'styletron-react';

import { Handle, Remove } from '../Item';
import { containerStyles, componentListStyles, headerStyles, actionsStyles } from './styles';

export interface Props {
  children: React.ReactNode;
  columns?: number;
  label?: string;
  style?: React.CSSProperties;
  horizontal?: boolean;
  hover?: boolean;
  handleProps?: React.HTMLAttributes<any>;
  scrollable?: boolean;
  shadow?: boolean;
  placeholder?: boolean;
  unstyled?: boolean;
  onClick?(): void;
  onRemove?(): void;
}

export const Container = forwardRef<HTMLDivElement, Props>(
  (
    {
      children,
      columns = 1,
      handleProps,
      horizontal,
      hover,
      onClick,
      onRemove,
      label,
      placeholder,
      style,
      scrollable,
      shadow,
      unstyled,
      ...props
    }: Props,
    ref: any
  ) => {
    const Component = onClick ? 'button' : 'div';
    const [css] = useStyletron();

    return (
      <Component
        {...props}
        ref={ref}
        style={
          {
            ...style,
            '--columns': columns,
          } as React.CSSProperties
        }
        className={css(containerStyles(horizontal))}
        onClick={onClick}
        tabIndex={onClick ? 0 : undefined}
      >
        {label ? (
          <div className={css(headerStyles)}>
            {label}
            <div className={css(actionsStyles)}>
              {onRemove ? <Remove onClick={onRemove} /> : undefined}
              <Handle {...handleProps} />
            </div>
          </div>
        ) : null}
        {placeholder ? children : <ul className={css(componentListStyles(horizontal))}>{children}</ul>}
      </Component>
    );
  }
);
