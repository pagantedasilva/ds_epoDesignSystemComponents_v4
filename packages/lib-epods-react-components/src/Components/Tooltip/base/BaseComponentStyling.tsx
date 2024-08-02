import React from 'react';
import { marginSize, paddingSize } from '../../../Utilities/utils/Theming';
import * as meta from '../../../meta-data.json';
import { getBaseCustomProps } from '../../../Utilities/types/SharedProps';
import { TooltipProps } from '../index';

export const BaseComponentStyling = (props: TooltipProps) => ({
  Arrow: {
    style: ({ $theme }: any) => {
      return {
        backgroundColor: 'var(--epods--color-bg-overlays)',
      };
    },
  },
  Inner: {
    props: {
      'data-epo': `epo-tooltip-${meta.version}`,
      part: `epo-tooltip-${meta.version}`,
      className: props.className,
      ...getBaseCustomProps(props),
      id: props.id,
    },
    style: ({ $theme }: any) => {
      return {
        backgroundColor: 'var(--epods--color-bg-overlays)',
        fontFamily: 'var(--epods--font-base)',
        color: 'var(--epods--color-text-inverted)',
        border: 'none',
        ...paddingSize(
          $theme.tooltip.tooltipPaddingLeftRight,
          $theme.tooltip.tooltipPaddingTopBottom,
          $theme.tooltip.tooltipPaddingLeftRight,
          $theme.tooltip.tooltipPaddingTopBottom
        ),
        fontSize: $theme.tooltip.tooltipFontSize,
        lineHeight: $theme.tooltip.tooltipLineHeight,
        zIndex: 'var(--epods--zindex-tooltip)' as any,
        ':hover': {
          cursor: 'pointer',
        },
      };
    },
  },
});
