import React, { forwardRef } from 'react';
import { useStyletron, StyleObject } from 'styletron-react';
import { Handle, Remove } from '../Item';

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
    ref
  ) => {
    const Component = onClick ? 'button' : 'div';

    const [css] = useStyletron();
    const containerStyles: StyleObject = {
      display: 'flex',
      flexDirection: 'column',
      gridAutoRows: 'max-content',
      overflow: 'hidden',
      boxSizing: 'border-box',
      outline: 'none',
      minWidth: '350px',
      margin: '10px',
      borderRadius: '5px',
      minHeight: '200px',
      transition: 'background-color 350ms ease',
      border: '1px solid rgba(0, 0, 0, 0.05)',
      fontSize: '1em',
      overflowY: scrollable ? 'auto' : 'visible',
      justifyContent: placeholder ? 'center' : undefined,
      alignItems: placeholder ? 'center' : undefined,
      cursor: placeholder ? 'pointer' : undefined,
      color: placeholder ? 'rgba(0, 0, 0, 0.5)' : undefined,
      backgroundColor: placeholder ? 'orange' : 'rgba(246, 246, 246, 1)',
      borderStyle: placeholder ? 'dashed' : undefined,
      borderColor: placeholder ? 'rgba(0, 0, 0, 0.08)' : undefined,
      ':hover': {
        borderColor: placeholder ? 'rgba(0, 0, 0, 0.15)' : undefined,
        backgroundColor: hover ? 'rgb(235, 235, 235, 1)' : undefined,
      },
      ':focus-visible': {
        borderColor: 'transparent',
        boxShadow: '0 0 0 2px rgba(255, 255, 255, 0), 0 0px 0px 2px #4c9ffe',
      },
      ':not(:first-child)': {
        borderTopLeftRadius: label ? undefined : '5px',
        borderTopRightRadius: label ? undefined : '5px',
      },
      ':last-child': {
        borderBottom: label ? '1px solid rgba(0, 0, 0, 0.08)' : undefined,
        borderBottomLeftRadius: label ? '5px' : undefined,
        borderBottomRightRadius: label ? '5px' : undefined,
      },
    };

    const headerStyles: StyleObject = {
      display: 'flex',
      padding: '5px 20px',
      paddingRight: '8px',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: '#fff',
      borderTopLeftRadius: label ? '5px' : undefined,
      borderTopRightRadius: label ? '5px' : undefined,
      borderBottom: label ? '1px solid rgba(0, 0, 0, 0.08)' : undefined,
      ':hover': {
        '.Actions > *': {
          opacity: 1,
        },
      },
    };

    const actionsStyles: StyleObject = {
      display: 'flex',
      '> *:first-child:not(:last-child)': {
        opacity: 0,
        ':focus-visible': {
          opacity: 1,
        },
      },
    };

    const combinedStyles: StyleObject = {
      ...containerStyles,
      ...(unstyled && {
        overflow: 'visible',
        backgroundColor: 'transparent',
        border: 'none',
      }),
      ...(horizontal && {
        width: '100%',
        ul: {
          gridAutoFlow: 'column',
        },
      }),
      ...(shadow && {
        boxShadow: '0 1px 10px 0 rgba(34, 33, 81, 0.1)',
      }),
    };

    return (
      <Component
        {...props}
        ref={ref}
        style={{
          ...style,
          '--columns': columns,
        } as React.CSSProperties}
        className={css(combinedStyles)}
        onClick={onClick}
        tabIndex={onClick ? 0 : undefined}
      >
        {label ? (
          <div className={css(headerStyles)}>
            {label}
            <div className={css(actionsStyles)}>
              {onRemove && <Remove onClick={onRemove} />}
              <Handle {...handleProps} />
            </div>
          </div>
        ) : null}
        {placeholder ? children : <ul>{children}</ul>}
      </Component>
    );
  }
);
