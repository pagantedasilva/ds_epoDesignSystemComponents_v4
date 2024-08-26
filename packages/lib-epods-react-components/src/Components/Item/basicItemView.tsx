import React, { useState } from 'react';
import { borderRadius, marginSize } from '../../Utilities/utils/Theming';
import { StyleObject, Theme, useStyletron } from '../../Themes';
import { TItem } from '../List/types';
import * as meta from '../../meta-data.json';
import { MIcon, NoIcon } from '../Icon';

type TUtilClassname = {
  className: any;
  props: any;
  disabled: any;
  isHighlighted: any;
  subItemContent: any;
  selected: any;
  theme: any;
  size: any;
  css?: any;
};

export const ListItemStyle = ({
  $theme = Theme,
  $selected,
  $isHighlighted,
  $disabled,
  size,
  isCustom,
}: {
  $theme: typeof Theme;
  $isHighlighted: boolean;
  size?: string;
  $disabled?: boolean;
  $selected: boolean;
  isCustom?: boolean;
}) => {
  const _hoverDisabled = $disabled ? { borderColor: 'transparent' } : {};

  return {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    fontFamily: 'var(--epods--font-secondary)',
    fontWeight: '100',
    fontSize:
      size === 'compact'
        ? 'var(--epods--dropdown-compact-font-size)'
        : size === 'large'
          ? 'var(--epods--dropdown-large-font-size)'
          : size === 'mini'
            ? 'var(--epods--dropdown-mini-font-size)'
            : 'var(--epods--dropdown-default-font-size)',
    ...marginSize(
      'var(--epods--space-inset-xs)',
      'var(--epods--space-inset-xs)',
      'var(--epods--space-inset-xs)',
      'var(--epods--space-inset-xs)'
    ),
    backgroundColor: $selected
      ? 'var(--epods--color-bg-active)'
      : $isHighlighted
        ? 'var(--epods--color-bg-visited)'
        : 'none',
    borderRadius: 'var(--epods--list-item-border-radius)',
    border: 'var(--epods--list-item-transparent-border)',
    ':hover': {
      border: 'var(--epods--list-item-hover-border)',
      ..._hoverDisabled,
      backgroundColor: $selected
        ? 'var(--epods--color-bg-active)'
        : $isHighlighted
          ? 'var(--epods--color-bg-visited)'
          : 'transparent',
    },
    ':disabled, [aria-disabled="true"]': {
      backgroundColor: 'transparent !important',
      color: 'var(--epods--color-text-disabled)',
    },
  } as StyleObject;
};

const utilClassName = ({
  className,
  props,
  disabled,
  isHighlighted,
  subItemContent,
  selected,
  theme,
  size,
}: TUtilClassname) => {
  const _hoverDisabled = disabled ? { borderColor: 'transparent' } : {};

  return {
    ...ListItemStyle({
      ...props,
      ...{
        $disabled: disabled,
        $isHighlighted: isHighlighted,
        $selected: subItemContent ? false : selected,
        $theme: theme,
        size: size,
      },
    }),
    cursor: disabled ? 'default' : 'pointer',
    ':focus-within': {
      border: '1px solid var(--epods--color-border-active)',
      ..._hoverDisabled,
      backgroundColor: 'transparent',
      outline: 'none',
    },
  };
};

const utilEnhancer = (item: any, css: any) => {
  if (typeof item.icon == 'string') {
    return (
      <MIcon
        icon={item.icon}
        size="var(--epods--icon-size-small)"
        color="var(--epods--color-text-primary)"
        title={item.icon}
        className={css({
          marginRight: 'var(--epods--space-inset-s)',
        })}
      />
    );
  } else if (typeof item.icon == 'boolean' && item.icon === false) {
    return (
      <NoIcon
        className={css({
          marginRight: 'var(--epods--space-inset-s)',
        })}
      />
    );
  } else {
    return item.icon;
  }
};

export const BasicItemOption = (item: TItem & { actions?: React.ReactNode; customLayout?: React.ReactNode }) => {
  const [css] = useStyletron();
  const enhancer = utilEnhancer(item, css);

  return (
    <div
      id={String(item?.id)}
      className={css({
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        width: '100%',
        backgroundColor: item.selected ? 'var(--epods--color-bg-active)' : 'transparent',
        borderRadius: '4px',
      })}
    >
      <button
        data-epo="list-option-button"
        disabled={item.disabled}
        className={css({
          display: 'flex',
          flexGrow: 1,
          alignItems: 'center',
          borderWidth: 0,
          backgroundColor: 'transparent',
          ':focus': {
            outlineWidth: 0,
          },
          paddingTop: 'var(--epods--space-inset-xs)',
          paddingBottom: 'var(--epods--space-inset-xs)',
          paddingLeft: 'var(--epods--space-inset-s)',
          paddingRight: 'var(--epods--space-inset-s)',
          cursor: item.disabled ? 'unset' : 'pointer',
          color: item.disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)',
        })}
      >
        {enhancer && <div className={css({ flexShrink: 0 })}>{enhancer}</div>}
        <div
          className={css(
            typeof item.label === 'string'
              ? {
                  textOverflow: 'ellipsis',
                  overflow: 'hidden',
                  whiteSpace: 'nowrap',
                  ...borderRadius('var(--epods--border-radius)'),
                  display: 'flex',
                  alignItems: 'center',
                  flexGrow: 1,
                  textAlign: 'left',
                }
              : {
                  display: 'flex',
                  alignItems: 'center',
                  textAlign: 'left',
                  flexGrow: 1,
                }
          )}
        >
          {item.label}
        </div>
        {item.customLayout && <div className={css({ flexGrow: 1, textAlign: 'left' })}>{item.customLayout}</div>}
      </button>
      {item.actions && <div className={css({ flexShrink: 0 })}>{item.actions}</div>}
    </div>
  );
};

export const BasicItem = (props: any) => {
  const {
    selected,
    isHighlighted,
    disabled,
    theme,
    size,
    className,
    label,
    icon,
    id,
    checked,
    custom,
    subItemContent,
    subItemPosition,
    subListItemContent,
    subListItemPosition,
    onFocus,
    onBlur,
    actions,
    ...rest
  } = props;

  const [css] = useStyletron();
  const [ariaSelected, setAriaSelected] = useState<any>('false');
  const _role = disabled ? {} : { role: 'button', tabIndex: 0 };
  return (
    <div /* {..._role} */
      className={`${className} ${css(utilClassName({ className, props, disabled, isHighlighted, subItemContent, selected, theme, size }))}`}
      onFocus={(e) => {
        setAriaSelected(true);
        onFocus && onFocus(e);
      }}
      onBlur={(e) => {
        setAriaSelected(false);
        onBlur && onBlur(e);
      }}
      aria-disabled={disabled ? 'true' : 'false'}
      data-epo={`epo-item-${meta.version}`}
      part={`epo-item-${meta.version}`}
      {...rest}
    >
      <BasicItemOption
        label={label}
        icon={icon}
        id={id}
        disabled={disabled}
        selected={selected}
        size={size}
        checked={checked}
        custom={custom}
        actions={actions}
        //onClick={(e: any) => { onClick && onClick(e); }}
        subItemContent={subItemContent}
        subItemPosition={subItemPosition}
      />
    </div>
  );
};
