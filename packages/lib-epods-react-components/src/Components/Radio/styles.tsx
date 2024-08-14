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

interface ICheckboxIcon {
  children: any;
  className: string;
}

export const RadioIcon = styled<ICheckboxIcon, 'i', any>('i', ({ $theme }) => {
  return {
    color: 'var(--epods--color-text-inverted)',
    fontSize: 'var(--epods--checkbox-size-base)',
    verticalAlign: '0',
  };
});

export const RadioRoot = ($theme: any) => {
  return {
    alignItems: 'center',
    ...marginSize('0', '2px', '0', '2px'),
    ...paddingSize('0', '0', '0', '0'),
    position: 'relative' as any,
    display: 'flex',
    flexDirection: 'row',
  };
};

export const RadioLabel = (
  $theme: any,
  $disabled: boolean,
  { size = 'default', textDisplayMode = 'truncated' }: ISmartProps
) => {
  const isTruncated = textDisplayMode === 'truncated';

  return {
    paddingLeft: 'var(--epods--space-inset-s)',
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

export const RadioDescription = styled<any, 'div', any>(
  'div',
  ({ size, error, overrides, textDisplayMode = 'truncated' }) => {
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
      color: error ? 'var(--epods--checkbox-caption-error-color)' : 'var(--epods--checkbox-caption-color)',
      overflow: isTruncated ? 'hidden' : 'initial',
      whiteSpace: isTruncated ? 'nowrap' : 'normal',
      textOverflow: isTruncated ? 'ellipsis' : 'clip',
      ...(overrides && { ...overrides.style }),
    };
  }
);

export const RadioInput = ($theme: any, props: ISmartProps) => {
  const marginBottom = props.description
    ? {}
    : {
        marginTop: '0',
        marginRight: '0',
        marginBottom: 'var(--epods--space-inset-s)',
        marginLeft: '0',
      }; // TODO: create new variable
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
  $theme: any,
  $isFocused: boolean,
  $isHovered: boolean,
  $isActive: boolean,
  $disabled: boolean,
  $checked: boolean,
  $isIndeterminate: boolean,
  props: ISmartProps
) => {
  const state = $checked ? State.CHECKED : State.UNCHECKED;
  const formState = props.error ? FormState.ERROR : FormState.DEFAULT;
  const pseudoState = $disabled ? PseudoState.DISABLED : $isHovered ? PseudoState.HOVER : PseudoState.DEFAULT;

  const styles = ALL_STYLES[state][formState][pseudoState];
  let boxShadow = 'var(--epods--checkbox-tickShadow)';

  if ($checked || $isIndeterminate) {
    boxShadow = '0';
  } else if ($isHovered) {
    boxShadow = 'var(--epods--checkbox-tickShadowHover)';
  }

  if ($isFocused) {
    if ((props.error || props.isError) && !props.disabled) {
      boxShadow =
        $checked || $isIndeterminate
          ? 'var(--epods--checkbox-tickShadowFocusError)'
          : $isHovered
            ? 'var(--epods--checkbox-tickShadowFocusErrorNoGapHover)'
            : 'var(--epods--checkbox-tickShadowFocusErrorNoGap)';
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
    // if it has an error, override focus ring color
    ...((props.error || props.isError) && !props.disabled
      ? {
          '--epods--color-bg-primary': 'var(--epods--color-bg-toggle-error)',
        }
      : {}),
    boxShadow: boxShadow,
    ...((props.error || props.isError) &&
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
