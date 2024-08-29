import React from 'react';
import { useStyletron } from 'styletron-react';
import { MIcon } from '../../Icon';

export const PopoverListItem = (props: any) => {
  const [css] = useStyletron();

  const {
    label,
    icon,
    disabled,
    isNested,
    // size = 'default',
    // ...rest
  } = props;

  return (
    <div
      className={css({
        display: 'flex',
        alignItems: 'center',
        borderRadius: 'var(--epods--list-item-border-radius)',

        paddingTop: 'var(--epods--space-inset-xs)',
        paddingRight: 'var(--epods--space-inset-s)',
        paddingBottom: 'var(--epods--space-inset-xs)',
        paddingLeft: 'var(--epods--space-inset-s)',

        justifyContent: 'space-between',
        gap: '7px',
        border: 'var(--epods--list-item-transparent-border)',
        cursor: disabled ? 'default' : 'pointer',
        ':hover': {
          backgroundColor: disabled ? undefined : 'var(--epods--color-bg-visited)',
          // border: disabled ? undefined : 'var(--epods--list-item-hover-border)',
        },
        ':disabled, [aria-disabled="true"]': {
          backgroundColor: 'transparent !important',
          color: 'var(--epods--color-text-disabled)',
        },
      })}
    >
      <div
        className={css({
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
        })}
      >
        {icon && <MIcon icon={icon} />}
        <div
          className={css({
            fontFamily: 'var(--epods--font-secondary)',
            fontWeight: '100',
            fontSize: '16px',
            // size === 'compact' // TODO: Check why size conditions not work and apply it to fontSize
            // 	? 'var(--epods--dropdown-compact-font-size)'
            // 	: size === 'large'
            // 	? 'var(--epods--dropdown-large-font-size)'
            // 	: size === 'mini'
            // 	? 'var(--epods--dropdown-mini-font-size)'
            // 	: 'var(--epods--dropdown-default-font-size)',
          })}
        >
          {label}
        </div>
      </div>
      {isNested && <MIcon icon={'keyboard_arrow_right'} />}
    </div>
  );
};

export const PopoverSeparator = () => {
  const [css] = useStyletron();

  return (
    <hr
      className={css({
        borderTop: '1px solid var(--epods--color-border-light)',
        width: '95%',
        marginTop: 0,
        marginBottom: 0,
      })}
    ></hr>
  );
};
