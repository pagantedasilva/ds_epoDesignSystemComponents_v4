import React from 'react';
import { Button } from '../Button';
import { rootStyles, visibilityButtonStyles } from './styles';
import { InputProps } from './types';
import { InputOverrides } from './types';
import { VisibilityIcon } from './VisibilityIcon';
import { ButtonProps } from '../Button/types';

export const overrides = (props: InputProps): InputOverrides => {
  const { error, positive, disableFocusRing, disabled } = props;

  return {
    Root: {
      style: ({ $disabled, $isFocused }) =>
        rootStyles({
          $disabled,
          $isFocused,
          error,
          positive,
          disableFocusRing,
        }),
    },
    Input: {
      style: ({ $disabled }) => ({
        cursor: $disabled ? 'not-allowed' : undefined,
        ':-webkit-autofill': {
          boxShadow: '0 0 0px 1000px var(--epods--input-fill-autofilled) inset !important',
        },
      }),
    },
    MaskToggleButton: {
      component: (args: ButtonProps) => {
        return (
          <div
            className="d-flex align-items-center"
            style={{ marginRight: 'var(--epods--input-visibility-button-right-margin)' }}
          >
            <Button
              {...args}
              theme="minimal"
              disabled={disabled}
              aria-label="Show password"
              title={undefined}
              focusInset
              overrides={{
                BaseButton: {
                  style: visibilityButtonStyles,
                },
              }}
            />
          </div>
        );
      },
    },
    MaskToggleShowIcon: {
      component: () => <VisibilityIcon visible={true} disabled={disabled} />,
    },
    MaskToggleHideIcon: {
      component: () => <VisibilityIcon visible={false} disabled={disabled} />,
    },
    EndEnhancer: {
      style: () => {
        if (props.positive) {
          return { display: 'var(--epods--input-success-icon-display)' };
        }
      },
    },
  };
};
