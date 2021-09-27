import * as meta from '../../../meta-data.json';
import React from 'react';
import { borderRadius, paddingSize } from "../../../Utilities/utils/Theming";

export const BaseComponentStyling = (props: any) => ({
  Inner: {
    props: {
      'data-epo': `epo-popover-${meta.version}`,
      part: `epo-popover-${meta.version}`,
      $as: 'div',
    },
    style: ({ $theme }: any) => ({
        backgroundColor: $theme.popover.popoverBackground,
        color: $theme.popover.popoverText,
        fontFamily: 'var(--epods--font-secondary)',
        border: 'none',
        ...paddingSize(
          props.accessibilityType === 'tooltip'
            ? $theme.tooltip.tooltipPaddingTopBottom
            : $theme.popover.popoverPadding,
          props.accessibilityType === 'tooltip'
            ? $theme.tooltip.tooltipPaddingLeftRight
            : $theme.popover.popoverPadding,
          props.accessibilityType === 'tooltip'
            ? $theme.tooltip.tooltipPaddingTopBottom
            : $theme.popover.popoverPadding,
          props.accessibilityType === 'tooltip'
            ? $theme.tooltip.tooltipPaddingLeftRight
            : $theme.popover.popoverPadding,
        ),
        fontSize: $theme.popover.popoverFontSize,
        lineHeight: $theme.popover.popoverLineHeight,
        //TODO: remove !important
        ...borderRadius(
          props.accessibilityType === 'tooltip' ? '0rem !important' : 'var(--epods--border-radius) !important',
        ),
        ':hover': {
          cursor: 'pointer',
        },
    }),
  },
  Body: {
    style: () => {
      return {
        ...borderRadius('var(--epods--border-radius) !important'),
        boxShadow: '0 0.2rem 0.6rem rgba(28, 55, 89, 0.16), 0 0.8rem 2.4rem rgba(28, 51, 79, 0.38)',
      };
    },
  },
  Arrow: {
    props: {
      'data-epo': `epo-popover-${meta.version}`,
      part: `epo-popover-${meta.version}`,
    },
    style: ({ $theme }: any) => {
      console.log($theme.popover)

      return {
        backgroundColor: $theme.popover.popoverBackground,
      };
    },
  },
});
