import React from 'react';
import { CustomCardHeader } from './CardHeader';
import { bodyStyle, rootStyles } from './styles';
import { TInsertCardSize } from './types';
import { ReactNode } from 'react';
import { CardOverrides } from 'baseui/card';

export const overrides = (
  size: TInsertCardSize,
  contentForCopy: string, //might be changed on project needs.
  headerSecondaryContent: ReactNode,
  headerTitleContent: ReactNode,
  headerActionButtons: ReactNode,
  focusable?: boolean,
  tabIndex?: number,
  copyButtonAriaLabel?: string
): CardOverrides => {
  return {
    Root: {
      style: () => rootStyles,
      props: {
        tabIndex: tabIndex,
        inert: focusable ? undefined : '',
      },
    },
    Body: {
      style: () => bodyStyle,
    },
    Title: {
      component: () => (
        <CustomCardHeader
          size={size}
          copyText={contentForCopy}
          headerSecondaryContent={headerSecondaryContent}
          headerTitleContent={headerTitleContent}
          headerActionButtons={headerActionButtons}
          copyButtonAriaLabel={copyButtonAriaLabel}
        />
      ),
    },
  };
};
