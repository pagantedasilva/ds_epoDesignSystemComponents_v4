import { styled } from 'baseui';
import { borderColor, borderStyle, borderWidth, marginSize, paddingSize } from '../../Utilities/utils/Theming';
import {
  ALL_STYLES,
  CaptionFontSize,
  CaptionLineHeight,
  CheckBoxFontSize,
  CheckBoxLineHeight,
  FormState,
  PseudoState,
  State,
} from '../Checkbox/styles';
import { ISmartProps } from './types';
import { ReactNode } from 'react';

interface ICheckboxIcon {
  children: ReactNode;
  className: string;
}

export const RadioIcon = styled<'i', ICheckboxIcon, any>('i', () => {
  return {
    color: 'var(--epods--color-text-inverted)',
    fontSize: 'var(--epods--checkbox-size-base)',
    verticalAlign: '0',
  };
});

export const RadioRoot = () => {
  return {
    alignItems: 'center',
    ...marginSize(
      '0',
      'var(--epods--radio-root-side-margin)',
      'var(--epods--radio-root-bottom-margin)',
      'var(--epods--radio-root-side-margin)'
    ),
    ...paddingSize('0', '0', '0', '0'),
    position: 'relative' as any,
    display: 'flex',
    flexDirection: 'row',
  };
};

export const RadioLabel = ($disabled: boolean, { size = 'default', textDisplayMode = 'truncated' }: ISmartProps) => {
  const isTruncated = textDisplayMode === 'truncated';

  return {
    paddingLeft: 'var(--epods--checkbox-label-padding-left)',
    paddingTop: 'var(--epods--radio-label-top-padding)',
    paddingBottom: 'var(--epods--radio-label-bottom-padding)',
    alignItems: 'center',
    overflow: isTruncated ? 'hidden' : 'initial',
    whiteSpace: isTruncated ? 'nowrap' : 'normal',
    textOverflow: isTruncated ? 'ellipsis' : 'clip',
    lineHeight: CheckBoxLineHeight[size],
    fontFamily: 'var(--epods--font-base)',
    fontSize: CheckBoxFontSize[size],
    marginRight: 'var(--epods--checkbox-label-horizontal-padding)',
    color: $disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--checkbox-label-color)',
  };
};

export const RadioDescription = styled<'div', any, any>(
  'div',
  ({ size, error, warning, overrides, textDisplayMode = 'truncated' }) => {
    const isTruncated = textDisplayMode === 'truncated';

    return {
      maxWidth: 'none',
      marginTop: 'var(--epods--checkbox-label-top-padding)',
      marginLeft: 'var(--epods--checkbox-caption-margin)',
      marginBottom: 'var(--epods--space-inset-s)',
      alignItems: 'center',
      lineHeight: CaptionLineHeight[size],
      fontFamily: 'var(--epods--font-base)',
      fontSize: CaptionFontSize[size],
      color: error
        ? 'var(--epods--checkbox-caption-error-color)'
        : warning
          ? 'var(--epods--checkbox-caption-warning-color)'
          : 'var(--epods--checkbox-caption-color)',
      overflow: isTruncated ? 'hidden' : 'initial',
      whiteSpace: isTruncated ? 'nowrap' : 'normal',
      textOverflow: isTruncated ? 'ellipsis' : 'clip',
      ...(overrides && { ...overrides.style }),
    };
  }
);

export const RadioInput = (props: ISmartProps) => {
  const marginBottom = props.description
    ? {}
    : {
        marginTop: '0',
        marginRight: '0',
        marginBottom: 'var(--epods--space-inset-s)',
        marginLeft: '0',
      };
  return {
    cursor: !props.disabled ? 'pointer' : 'not-allowed',
    height: 'var(--epods--checkbox-size-base)',
    width: 'var(--epods--checkbox-size-base)',
    ...marginBottom,
  };
};

/**
 * Outter dot color control
 */
export const RadioCheckmark = (
  $isFocused: boolean,
  $isHovered: boolean,
  $disabled: boolean,
  $checked: boolean,
  $isIndeterminate: boolean,
  props: ISmartProps
) => {
  const state = $checked ? State.CHECKED : State.UNCHECKED;
  const formState = props.error ? FormState.ERROR : props.warning ? FormState.WARNING : FormState.DEFAULT;
  const pseudoState = $disabled ? PseudoState.DISABLED : $isHovered ? PseudoState.HOVER : PseudoState.DEFAULT;

  const styles = ALL_STYLES[state][formState][pseudoState];
  let boxShadow = 'var(--epods--checkbox-tickShadow)';

  if ($checked || $isIndeterminate) {
    boxShadow = '0';
  } else if ($isHovered) {
    boxShadow = 'var(--epods--checkbox-tickShadowHover)';
  }

  if ($isFocused) {
    if (props.error && !props.disabled) {
      boxShadow =
        $checked || $isIndeterminate
          ? 'var(--epods--checkbox-tickShadowFocusError)'
          : $isHovered
            ? 'var(--epods--checkbox-tickShadowFocusErrorNoGapHover)'
            : 'var(--epods--checkbox-tickShadowFocusErrorNoGap)';
    } else if (props.warning && !props.disabled) {
      boxShadow =
        $checked || $isIndeterminate
          ? 'var(--epods--checkbox-tickShadowFocusWarning)'
          : $isHovered
            ? 'var(--epods--checkbox-tickShadowFocusWarningNoGapHover)'
            : 'var(--epods--checkbox-tickShadowFocusWarningNoGap)';
    } else {
      boxShadow =
        $checked || $isIndeterminate
          ? 'var(--epods--checkbox-tickShadowFocus)'
          : $isHovered
            ? 'var(--epods--checkbox-tickShadowFocusNoGapHover)'
            : 'var(--epods--checkbox-tickShadowFocusNoGap)';
    }
  }

  return {
    ...marginSize('0', '0', '0', '0'),
    ...paddingSize('0', '0', '0', '0'),
    height: 'var(--epods--checkbox-size-base)',
    width: 'var(--epods--checkbox-size-base)',
    alignSelf: 'center',
    ...borderStyle('solid'),
    ...borderWidth('1px'),
    ...borderColor('transparent'),
    ...styles,
    outline: 'none',
    // if it has an error or warning, override focus ring color
    ...(props.error && !props.disabled
      ? {
          '--epods--color-bg-primary': 'var(--epods--color-bg-toggle-error)',
        }
      : props.warning && !props.disabled
        ? {
            '--epods--color-bg-primary': 'var(--epods--checkbox-tickFillWarningSelected)',
          }
        : {}),
    boxShadow: boxShadow,
    ...(props.error &&
      !props.disabled && {
        backgroundColor:
          $checked || $isIndeterminate
            ? 'var(--epods--radioGroup-tickFillErrorSelected)'
            : $isHovered
              ? 'var(--epods--checkbox-tickFillErrorHover)'
              : 'var(--epods--checkbox-tickFillError)',
        borderWidth:
          $checked || $isIndeterminate
            ? 'var(--epods--checkbox-tickBorderErrorWidth)'
            : 'var(--epods--checkbox-tickBorderErrorWidthUnchecked)',
        borderColor: 'var(--epods--checkbox-tickBorderError)',
      }),
    ...(props.warning &&
      !props.disabled && {
        backgroundColor:
          $checked || $isIndeterminate
            ? 'var(--epods--radioGroup-tickFillWarningSelected)'
            : $isHovered
              ? 'var(--epods--checkbox-tickFillWarningHover)'
              : 'var(--epods--checkbox-tickFillWarning)',
        borderWidth:
          $checked || $isIndeterminate
            ? 'var(--epods--checkbox-tickBorderWarningWidth)'
            : 'var(--epods--checkbox-tickBorderWarningWidthUnchecked)',
        borderColor: 'var(--epods--checkbox-tickBorderWarning)',
      }),
  };
};

export const RadioCheckmarkInner = ($isActive: boolean, $disabled: boolean, $checked: boolean) => {
  const commonStyles = {
    width: 'var(--epods--radio-size-inner)',
    height: 'var(--epods--radio-size-inner)',
  };

  if ($disabled) {
    return $checked
      ? {
          ...commonStyles,
          ...borderColor('var(--epods--checkbox-tickMarkFillBorderDisabled)'),
          ...borderStyle('solid'),
          ...borderWidth('1px'),
          backgroundColor: 'var(--epods--checkbox-tickMarkFillDisabled)',
        }
      : {
          ...commonStyles,
          backgroundColor: 'var(--epods--color-bg-inactive-boxes-disabled)',
        };
  }

  return $checked
    ? {
        ...commonStyles,
        backgroundColor: 'var(--epods--checkbox-tickMarkFill)',
      }
    : {
        ...commonStyles,
        ...($isActive && { backgroundColor: 'var(--epods--checkbox-tickFillErrorHover)' }),
      };
};
