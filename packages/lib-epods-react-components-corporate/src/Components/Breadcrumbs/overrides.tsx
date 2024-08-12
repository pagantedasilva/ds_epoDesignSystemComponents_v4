import React from 'react';

import { MIcon } from '@epo/epods-react-components/src/Components/Icon';
import { rootStyles } from './styles';
import { BreadcrumbsProps } from './types';

export const overrides = (props: BreadcrumbsProps) => {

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
      style: ({ $isFocused, $disabled }: any) => {
        return { ...rootStyles({ $isFocused, $disabled }) };
        // return { ...rootStyles({ $isFocused, $disabled, error, positive, disableFocusRing }) };
      },
    },
    MaskToggleShowIcon: {
      component: () => visibilityIcon(true),
    },
    MaskToggleHideIcon: {
      component: () => visibilityIcon(false),
    },
  };
};
