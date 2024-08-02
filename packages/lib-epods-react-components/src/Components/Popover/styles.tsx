import { PopoverProps, StatefulPopoverProps } from '.';
import { borderColor, borderRadius, borderWidth, marginSize, paddingSize } from '../../Utilities/utils/Theming';

const PopoverSizes: { [key: string]: string } = {
  large: 'var(--epods--popover-large-size)',
  default: 'var(--epods--popover-default-size)',
  compact: 'var(--epods--popover-compact-size)',
  mini: 'var(--epods--popover-mini-size)',
};

const PopoverPadding: { [key: string]: { right: string; leftVertical: string } } = {
  large: {
    right: 'var(--epods--popover-large-padding-right)',
    leftVertical: 'var(--epods--popover-large-padding-leftVertical)',
  },
  default: {
    right: 'var(--epods--popover-default-padding-right)',
    leftVertical: 'var(--epods--popover-default-padding-leftVertical)',
  },
  compact: {
    right: 'var(--epods--popover-compact-padding-right)',
    leftVertical: 'var(--epods--popover-compact-padding-leftVertical)',
  },
  mini: {
    right: 'var(--epods--popover-mini-padding-right)',
    leftVertical: 'var(--epods--popover-mini-padding-leftVertical)',
  },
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

export const popoverBaseStyle = (props: StatefulPopoverProps & PopoverProps) => {
  const { size = 'default' } = props;

  const isPresetPopoverSize = ['large', 'default', 'compact', 'mini'].includes(size);
  const width = isPresetPopoverSize ? PopoverSizes[size] : size;

  const isPresetPopoverPaddingSize = ['large', 'default', 'compact', 'mini'].includes(size);
  const paddingValues = isPresetPopoverPaddingSize ? PopoverPadding[size] : { right: size, leftVertical: size };
  const rightPadding = `${paddingValues.right}`;
  const leftVerticalPadding = `${paddingValues.leftVertical}`;

  const isPresetPopoverFontSize = ['large', 'default', 'compact', 'mini'].includes(size);
  const fontSize = isPresetPopoverFontSize ? PopoverFontSize[size] : size;

  const isPresetPopoverLineHeight = ['large', 'default', 'compact', 'mini'].includes(size);
  const lineHeight = isPresetPopoverLineHeight ? PopoverLineHeight[size] : size;

  return {
    backgroundColor: props.inverted ? 'var(--epods--color-bg-third-elevation)' : 'var(--epods--popover-background)',
    color: props.inverted ? 'var(--epods--color-text-primary)' : 'var(--epods--popover-text)',
    fontFamily: 'var(--epods--font-base)',
    ...marginSize('0px', '0px', '0px', '0px'),
    ...paddingSize(`${leftVerticalPadding}`, `${rightPadding}`, `${leftVerticalPadding}`, `${leftVerticalPadding}`),
    fontSize: fontSize,
    lineHeight: lineHeight,
    ...borderRadius('0px'),
    ':hover': {
      cursor: 'pointer',
    },
    maxWidth: width,
  };
};

export const popoverArrow = (props: StatefulPopoverProps & PopoverProps) => {
  return {
    boxShadow: 'none',
    backgroundColor: props.inverted ? 'var(--epods--color-bg-third-elevation)' : 'var(--epods--popover-background)',
    ...borderColor(
      props.inverted ? 'var(--epods--popover-border-inverted-color)' : 'var(--epods--popover-border-color)'
    ),
    ...borderWidth(
      props.inverted ? 'var(--epods--popover-border-inverted-width)' : 'var(--epods--popover-border-width)'
    ),
    borderStyle: props.inverted ? 'var(--epods--popover-border-inverted-style)' : 'var(--epods--popover-border-style)',
    height: 'var(--epods--popover-arrowSize)',
    width: 'var(--epods--popover-arrowSize)',
  };
};
