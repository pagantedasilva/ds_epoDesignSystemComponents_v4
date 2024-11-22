import { styled } from 'baseui';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { borderColor, borderStyle, borderWidth, marginSize, paddingSize } from '../../Utilities/utils/Theming';
import { IDummyProps } from './types';

export const CheckBoxFontSize: any = {
  mini: 'var(--epods--checkbox-label-mini-font-size)',
  compact: 'var(--epods--checkbox-label-compact-font-size)',
  default: 'var(--epods--checkbox-label-default-font-size)',
  large: 'var(--epods--checkbox-label-large-font-size)',
};

export const CheckBoxLineHeight: any = {
  mini: 'var(--epods--checkbox-label-mini-line-height)',
  compact: 'var(--epods--checkbox-label-compact-line-height)',
  default: 'var(--epods--checkbox-label-default-line-height)',
  large: 'var(--epods--checkbox-label-large-line-height)',
};

export const CaptionFontSize: any = {
  mini: 'var(--epods--checkbox-caption-default-size)',
  compact: 'var(--epods--checkbox-caption-default-size)',
  default: 'var(--epods--checkbox-caption-default-size)',
  large: 'var(--epods--checkbox-caption-large-size)',
};

export const CaptionLineHeight: any = {
  mini: 'var(--epods--checkbox-caption-default-line-height)',
  compact: 'var(--epods--checkbox-caption-default-line-height)',
  default: 'var(--epods--checkbox-caption-default-line-height)',
  large: 'var(--epods--checkbox-caption-large-line-height)',
};

export const CheckBoxSize: any = {
  mini: 'var(--epods--checkbox-size-mini)',
  compact: 'var(--epods--checkbox-size-default)',
  default: 'var(--epods--checkbox-size-default)',
  large: 'var(--epods--checkbox-size-large)',
};

export const CheckboxCaptionLeftMargin: any = {
  mini: 'var(--epods--checkbox-caption-margin-mini)',
  compact: 'var(--epods--checkbox-caption-margin-default)',
  default: 'var(--epods--checkbox-caption-margin-default)',
  large: 'var(--epods--checkbox-caption-margin-large)',
};

export const CheckboxDescription = styled<any, 'div', any>(
  'div',
  ({ $disabled, isError, labelplacement, size, checkboxSize, textDisplayMode = 'truncated' }) => {
    const isTruncated = textDisplayMode === 'truncated';
    const isLabelOnLeft = labelplacement === 'left';

    return {
      marginLeft: isLabelOnLeft
        ? 'var(--epods--checkbox-label-horizontal-padding)'
        : CheckboxCaptionLeftMargin[checkboxSize],
      marginTop: 'var(--epods--checkbox-label-top-padding)',
      marginBottom: 'var(--epods--space-inset-s)',
      marginRight: isLabelOnLeft ? '42px' : 'var(--epods--checkbox-label-horizontal-padding)',
      textAlign: isLabelOnLeft ? 'right' : 'left',
      lineHeight: CaptionLineHeight[size],
      fontFamily: 'var(--epods--font-base)',
      fontSize: CaptionFontSize[size],
      color: $disabled
        ? 'var(--epods--color-text-disabled)'
        : isError
          ? 'var(--epods--checkbox-caption-error-color)'
          : 'var(--epods--checkbox-caption-color)',
      overflow: isTruncated ? 'hidden' : 'visible',
      whiteSpace: isTruncated ? 'nowrap' : 'normal',
      textOverflow: isTruncated ? 'ellipsis' : 'clip',
    };
  }
);

export const CheckboxIcon = (props: any) => {
  const iconColor = props.error
    ? 'var(--epods--checkbox-tickMarkFillError)'
    : props.disabled
      ? 'var(--epods--checkbox-tickMarkFillDisabled)'
      : 'var(--epods--checkbox-tickMarkFill)';

  return {
    fill: iconColor,
    color: iconColor,
    fontSize: '16px',
    width: '16px',
    height: '16px',
  };
};

interface ICheckboxCustomIcon {
  isfocused: string;
  disabled: boolean;
  children: any;
  className: string;
  checkmarkiconactive?: any;
  checked?: boolean;
}

export const CheckboxCustomIcon = styled<ICheckboxCustomIcon, 'i', any>(
  'i',
  ({ checked, checkmarkiconactive, isfocused, disabled, $theme }) => {
    const colorStatus = checked
      ? checkmarkiconactive || $theme.colors.tickFillSelected
      : 'var(--epods--checkbox-tickFill)';
    return {
      width: '16px',
      height: 'var(--epods--line-height-p)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      color: disabled ? $theme.colors.tickFillDisabled : colorStatus,
      fontSize: '22px',
      fontFamily: 'EPO-DS-Custom-Icon-Font-V2 !important',
      fontStyle: 'normal',
      lineHeight: 'var(--epods--line-height-h3)',
      verticalAlign: '0',
      cursor: disabled ? 'not-allowed' : 'pointer',
      textShadow:
        isfocused === 'true'
          ? '0 0 2px var(--epods--color-border-focus), 0 0 2px var(--epods--color-border-focus), 0 0 2px var(--epods--color-border-focus), 0 0 2px var(--epods--color-border-focus), 0 0 3px var(--epods--color-border-focus), 0 0 3px var(--epods--color-border-focus)'
          : 'none',
    };
  }
);

export const CheckboxRoot = ($theme: any, props: any, checked: boolean, isfocused: boolean) => {
  const aligment = props.labelPlacement === 'left' ? { justifyContent: 'end' } : {};
  const itemList = props.isListItem
    ? {
        borderWidth: '1px',
        borderStyle: 'solid',
        borderRadius: '4px',
        borderColor: isfocused ? 'var(--epods--color-border-active) !important' : 'transparent',
        backgroundColor: 'transparent',
        outline: 'none',
        paddingLeft: 'var(--epods--space-inset-s)',
        paddingRight: 'var(--epods--space-inset-s)',
        paddingTop: 'var(--epods--space-inset-xs)',
        paddingBottom: 'var(--epods--space-inset-xs)',
      }
    : {};
  const itemListHover = props.isListItem
    ? {
        ':hover': {
          borderWidth: '1px',
          borderStyle: 'solid',
          borderRadius: '4px',
          borderColor: 'transparent',
          backgroundColor: 'var(--epods--color-bg-visited)',
          outline: 'none',
          paddingLeft: 'var(--epods--space-inset-s)',
          paddingRight: 'var(--epods--space-inset-s)',
          paddingTop: 'var(--epods--space-inset-xs)',
          paddingBottom: 'var(--epods--space-inset-xs)',
        },
      }
    : {};
  return {
    alignItems: 'center',
    ...marginSize('0', '0', '0', '0'),
    ...paddingSize('0', '0', '0', '0'),
    ...aligment,
    position: 'relative' as any,
    ...itemList,
    ...itemListHover,
  };
};

export const CheckboxLabel = ($theme: typeof Theme, $disabled: boolean, props: IDummyProps) => {
  const { size = 'default', textDisplayMode = 'truncated' } = props;
  const isTruncated = textDisplayMode === 'truncated';

  return {
    paddingLeft: props.children ? 'var(--epods--checkbox-label-horizontal-padding)' : '0',
    alignItems: 'center',
    overflow: isTruncated ? 'hidden' : 'visible',
    whiteSpace: isTruncated ? 'nowrap' : 'normal',
    textOverflow: isTruncated ? 'ellipsis' : 'clip',
    fontFamily: 'var(--epods--font-base)',
    color: $disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--checkbox-label-color)',
    fontSize: CheckBoxFontSize[size],
    lineHeight: CheckBoxLineHeight[size],
    //display: 'flex',
    //flexDirection: 'row',
    width: '100%',
  };
};

export const CheckboxInput = ($theme: any, $disabled: boolean, checkboxSize: string) => {
  return {
    cursor: $disabled ? 'not-allowed' : 'pointer',
    height: CheckBoxSize[checkboxSize],
    width: CheckBoxSize[checkboxSize],
    zIndex: 2,
    opacity: 0.01,
  };
};

export enum State {
  CHECKED = 'CHECKED',
  UNCHECKED = 'UNCHECKED',
}
export enum FormState {
  DEFAULT = 'DEFAULT',
  ERROR = 'ERROR',
}
export enum PseudoState {
  DEFAULT = 'DEFAULT',
  HOVER = 'HOVER',
  DISABLED = 'DISABLED',
}

export const ALL_STYLES: any = {
  //Record<State, Record<FormState, Record<PseudoState, StyleObject>>> = { // TODO: check
  [State.CHECKED]: {
    [FormState.DEFAULT]: {
      [PseudoState.DEFAULT]: {
        backgroundColor: 'var(--epods--checkbox-tickFillSelected)',
        ...borderColor('var(--epods--checkbox-tickFillSelected)'),
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      },
      [PseudoState.HOVER]: {
        // Not on DS (copy of default)
        backgroundColor: 'var(--epods--checkbox-tickFillSelected)',
        ...borderColor('var(--epods--checkbox-tickFillSelected)'),
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      },
      [PseudoState.DISABLED]: {
        backgroundColor: 'var(--epods--checkbox-tickFillSelectedDisabled)',
        ...borderColor('var(--epods--checkbox-tickFillSelectedDisabled)'),
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      },
    },
    [FormState.ERROR]: {
      [PseudoState.DEFAULT]: {
        backgroundColor: 'var(--epods--checkbox-tickFillError)',
        ...borderColor('var(--epods--checkbox-tickBorderError)'),
        // not in DS
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      },
      [PseudoState.HOVER]: {
        // not in DS
        backgroundColor: 'var(--epods--checkbox-tickFillError)',
        ...borderColor('var(--epods--checkbox-tickBorderError)'),
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      },
      [PseudoState.DISABLED]: {
        // not in DS
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      },
    },
  },
  [State.UNCHECKED]: {
    [FormState.DEFAULT]: {
      [PseudoState.DEFAULT]: {
        backgroundColor: 'var(--epods--checkbox-tickFill)',
        ...borderColor('var(--epods--checkbox-tickBorder)'),
      },
      [PseudoState.HOVER]: {
        backgroundColor: 'var(--epods--checkbox-tickFillHover)',
        ...borderColor('var(--epods--checkbox-tickBorder)'),
      },
      [PseudoState.DISABLED]: {
        backgroundColor: 'var(--epods--color-bg-inactive-boxes-disabled)',
        ...borderColor('var(--epods--checkbox-tickBorderDisabled)'),
      },
    },
    [FormState.ERROR]: {
      [PseudoState.DEFAULT]: {
        backgroundColor: 'var(--epods--checkbox-tickFill)',
        ...borderColor('var(--epods--checkbox-tickBorderError)'),
      },
      [PseudoState.HOVER]: {
        backgroundColor: 'var(--epods--checkbox-tickFillHover)',
        ...borderColor('var(--epods--checkbox-tickBorderError)'),
      },
      [PseudoState.DISABLED]: {
        // Not on DS
      },
    },
  },
};

export const CheckboxCheckmark = (
  $theme: typeof Theme,
  $isFocused: any,
  $isHovered: any,
  $isActive: any,
  $disabled: any,
  $checked: any,
  $isIndeterminate: any,
  props: any,
  checkboxSize: string
) => {
  const state = $checked || $isIndeterminate ? State.CHECKED : State.UNCHECKED;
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
    if (props.error || props.isError) {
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
    // override for base web defaults
    ...marginSize(props.textDisplayMode == 'truncated' ? '0' : '3px', '0', '0', '0'),
    ...paddingSize('0', '0', '0', '0'),
    height: CheckBoxSize[checkboxSize],
    width: CheckBoxSize[checkboxSize],
    alignSelf: props.textDisplayMode == 'truncated' ? 'center' : 'baseline',
    ...borderStyle('solid'),
    ...borderWidth('1px'),
    ...borderColor('transparent'),
    ...styles,
    outline: 'none',
    // if it has an error, override focus ring color
    ...(props.error || props.isError
      ? {
          '--epods--color-bg-primary': 'var(--epods--color-bg-toggle-error)',
        }
      : {}),
    boxShadow: boxShadow,
    ...((props.error || props.isError) && {
      backgroundColor:
        $checked || $isIndeterminate
          ? 'var(--epods--checkbox-tickFillErrorSelected)'
          : 'var(--epods--checkbox-tickFillError)',
      borderWidth:
        $checked || $isIndeterminate
          ? 'var(--epods--checkbox-tickBorderErrorWidth)'
          : 'var(--epods--checkbox-tickBorderErrorWidthUnchecked)',
      borderColor: 'var(--epods--checkbox-tickBorderError)',
    }),
  };
};
