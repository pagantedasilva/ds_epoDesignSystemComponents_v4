/**
 * EXPERIMENTAL TEST POC
 */

import React, { useState } from 'react';
import { StyleObject, useStyletron } from '../../../Themes';
import meta from '../../../meta-data.json';
import { MIcon, NoIcon } from '../../Icon';
import { ListItemStyle, basicItemOptionStyle, containerStyle, utilEnhancerStyle } from '../styles';
import { Button } from '../../Button';
import { Checkbox } from '../../Checkbox';

export const utilClassName = ({ className, props, disabled, selected, size }: any) => {
  const _hoverDisabled = disabled ? { borderColor: 'transparent' } : {};

  return {
    ...ListItemStyle({
      ...props,
    }),
    cursor: disabled ? 'default' : 'pointer',
    flexGrow: '1',
    ':focus-within': {
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'var(--epods--color-border-active)',
      ..._hoverDisabled,
      backgroundColor: 'transparent',
      outline: 'none',
    },
  };
};

export const ItemWrapper = React.forwardRef((props: any, ref: any) => {
  const {
    selected,
    isHighlighted,
    disabled,
    size,
    className,
    id,
    actions,
    actionsOnSelected,
    children,
    split,
    ...rest
  } = props;

  const [css] = useStyletron();
  const [isSubitemsOpen, setSubitemsOpen] = useState<boolean>(false);
  const { onClick, ...basicProps } = props;

  return (
    <div className={css(containerStyle)} ref={ref}>
      <div
        className={`${className} ${css({
          ...utilClassName({ className, props, disabled, selected, size }),
          width: '100%',
          overflow: 'hidden',
          borderRadius: '4px',
        })}`}
        aria-disabled={disabled ? 'true' : 'false'}
        data-epo={`epo-item-${meta.version}`}
        part={`epo-item-${meta.version}`}
        {...rest}
      >
        <div id={String(id)} className={css(basicItemOptionStyle(selected, isSubitemsOpen, size))}>
          {children}
        </div>
      </div>
      {split}
    </div>
  );
});

const utilEnhancer = (icon: any, css: any, iconSize = 'var(--epods--icon-size-small)', textColor) => {
  if (typeof icon == 'string') {
    return <MIcon icon={icon} size={iconSize} color={textColor} title={icon} className={css(utilEnhancerStyle)} />;
  } else if (typeof icon == 'boolean' && icon === false) {
    return <NoIcon className={css(utilEnhancerStyle)} />;
  } else {
    return icon;
  }
};

const getTextColor = (disabled, signal) => {
  let textColor = disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)';
  if (!disabled) {
    switch (signal) {
      case 'success':
        textColor = 'var(--epods--color-signal-success-text)';
        break;
      case 'warning':
        textColor = 'var(--epods--color-signal-warning-text)';
        break;
      case 'info':
        textColor = 'var(--epods--color-signal-info-text)';
        break;
      case 'error':
        textColor = 'var(--epods--color-signal-error-text)';
        break;

      default:
        textColor = 'var(--epods--color-text-primary)';
        break;
    }
  }
  return textColor;
};

export const mainButtonStyle = (disabled, signal = '', size = 'default') => {
  return {
    display: 'flex',
    flexGrow: 1,
    alignItems: 'center',
    borderWidth: 0,
    backgroundColor: 'transparent',
    ':focus': {
      outlineWidth: 0,
    },
    width: '100%',
    paddingTop: size == 'compact' ? '0' : 'var(--epods--space-inset-xs)',
    paddingBottom: size == 'compact' ? '0' : 'var(--epods--space-inset-xs)',
    paddingLeft: size == 'compact' ? 'var(--epods--space-inset-xs)' : 'var(--epods--space-inset-s)',
    cursor: disabled ? 'unset' : 'pointer',
    color: getTextColor(disabled, signal),
    overflow: 'hidden',
    fontFamily: 'var(--epods--font-secondary)',
    fontWeight: '100',
    fontSize: 'var(--epods--dropdown-default-font-size)',
  } as StyleObject;
};

export const MainButtonOption = React.forwardRef(
  (
    {
      id,
      children,
      icon,
      iconSize,
      disabled,
      isSelected,
      onToggle,
      onClick,
      actionsOnSelected,
      iconAfter,
      iconBefore,
      showCheckbox,
      signal,
      size,
      selectedPath,
      childItems,
      className,
      ...rest
    }: any,
    ref: any
  ) => {
    const [css] = useStyletron();
    const enhancer = utilEnhancer(icon, css, iconSize, getTextColor(disabled, signal));

    const isGroupLabel = rest.isGroupLabel ? { marginLeft: 'var(--epods--space-inset-negative-xs)' } : {};

    const ariaSelected = isSelected ? { 'aria-selected': 'true' } : {};
    const ariaDisabled = disabled ? { 'aria-disabled': 'true' } : {};

    return (
      <button
        data-epo="list-option-button"
        disabled={disabled}
        ref={ref}
        {...ariaSelected}
        {...ariaDisabled}
        onClick={(e) => {
          //onToggle && onToggle(id)
          onClick && onClick(e);
        }}
        className={className + ' ' + css({ ...mainButtonStyle(disabled, signal, size), ...isGroupLabel })}
        {...rest}
      >
        {iconBefore && <MIcon icon={iconBefore} />}
        {showCheckbox && <Checkbox checked={isSelected} disabled={disabled} className="mr-s2" />}
        {icon && <div className={css({ flexShrink: 0, display: 'flex' })}>{enhancer}</div>}
        <div className="w-100 text-left">
          <div
            className={css({
              flexGrow: '1',
              textOverflow: 'ellipsis',
              overflow: 'hidden',
              whiteSpace: 'nowrap',
            })}
          >
            {children}
          </div>
        </div>
        {iconAfter && <MIcon icon={iconAfter} className={css({ marginLeft: 'auto' })} />}
      </button>
    );
  }
);

export const SecondaryActions = ({ children, ...rest }) => {
  return (
    <div
      className="ml-s mr-xs pl-s border-left border-light d-flex"
      onClick={(e) => {
        e.stopPropagation();
      }}
    >
      {children}
    </div>
  );
};
