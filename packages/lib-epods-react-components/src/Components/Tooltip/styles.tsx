import { StyleObject } from 'styletron-react';
import { paddingSize } from '../../Utilities/utils/Theming';
import { ISharedOwnProps } from './types';

export const commonTooltipInnerOverrides = {
  borderRadius: 'var(--epods--popover-radius)',
  paddingLeft: 'var(--epods--tooltip-padding-left-right)',
  paddingRight: 'var(--epods--tooltip-padding-left-right)',
  paddingTop: 'var(--epods--tooltip-padding-top-bottom)',
  paddingBottom: 'var(--epods--tooltip-padding-top-bottom)',
  backgroundColor: 'var(--epods--tooltip-background)',
  color: 'var(--epods--tooltip-text)',
  border: 'none',
};

export const commonTooltipBodyOverrides = {
  borderRadius: 'var(--epods--popover-radius)',
  border: 'none',
};

export const commonTooltipArrowOverrides = {
  backgroundColor: 'var(--epods--tooltip-background)',
};

const PopoverFontSize: { [key: string]: string } = {
  large: 'var(--epods--popover-large-font-size)',
  default: 'var(--epods--popover-default-font-size)',
  compact: 'var(--epods--popover-compact-font-size)',
  mini: 'var(--epods--popover-mini-font-size)',
};

const PopoverLineHeight: { [key: string]: string } = {
  large: 'var(--epods--popover-large-line-height)',
  default: 'var(--epods--popover-default-line-height)',
  compact: 'var(--epods--popover-compact-line-height)',
  mini: 'var(--epods--popover-mini-line-height)',
};

export const tooltipBaseStyle = ($theme: any, props: any) => {
  const isPresetPopoverFontSize = ['large', 'default', 'compact', 'mini'].includes(props.size);
  const fontSize = isPresetPopoverFontSize ? PopoverFontSize[props.size] : props.size;

  const isPresetPopoverLineHeight = ['large', 'default', 'compact', 'mini'].includes(props.size);
  const lineHeight = isPresetPopoverLineHeight ? PopoverLineHeight[props.size] : props.size;

  return {
    maxWidth: '600px',
    fontFamily: 'var(--epods--font-base)',
    ...paddingSize(
      'var(--epods--space-inset-xs)', //$theme.tooltip.tooltipPaddingTopBottom,
      'var(--epods--space-inset-s)', //$theme.tooltip.tooltipPaddingLeftRight,
      'var(--epods--space-inset-xs)', //$theme.tooltip.tooltipPaddingTopBottom,
      'var(--epods--space-inset-s)' //$theme.tooltip.tooltipPaddingLeftRight,
    ),
    fontSize: fontSize,
    lineHeight: lineHeight,
    ':hover': {
      cursor: 'pointer',
    },
    ...commonTooltipInnerOverrides,
  };
};

export const tooltipArrow = ($theme: any) => {
  return {
    ...commonTooltipArrowOverrides,
  };
};

export const tooltipBody = ($theme: any, props: ISharedOwnProps) => {
  return {
    boxShadow: '0 1px 2px rgba(94, 124, 143, 0.4)',
    '@media print': {
      visibility: 'hidden',
    },
    zIndex: 'var(--epods--zindex-tooltip)',
    ...commonTooltipBodyOverrides,
  } as StyleObject;
};
