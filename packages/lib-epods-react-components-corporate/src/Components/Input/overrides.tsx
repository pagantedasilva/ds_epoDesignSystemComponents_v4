import React from 'react';

import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { rootStyles } from './styles';
import { InputProps } from './types';

export const overrides = (props: InputProps) => {
  const { error, positive, disableFocusRing } = props;

  const visibilityIcon: (visibility: boolean) => JSX.Element = (visibility) => {
    return (
      <MIcon
        icon={`visibility${visibility ? '' : '_off'}`}
        size="var(--epods--icon-small)"
        color="var(--epods--color-text-button-tertiary-disabled)"
      ></MIcon>
    );
  };

  return {
    Root: {
      style: ({ $disabled, $isFocused }) => {
        return { ...rootStyles({ $disabled, $isFocused, error, positive, disableFocusRing }) };
      },
    },
    Input: {
      style: ({ $disabled }) => ({
        cursor: $disabled ? 'not-allowed' : undefined,
        ':-webkit-autofill': {
          boxShadow: '0 0 0px 1000px var(--epods--input-fill-autofilled) inset !important',
        },
      }),
    },
    MaskToggleShowIcon: {
      component: () => visibilityIcon(true),
    },
    MaskToggleHideIcon: {
      component: () => visibilityIcon(false),
    },
  };
};
