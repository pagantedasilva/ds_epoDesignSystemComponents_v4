import { styled } from 'baseui';
import { LabelPlacement } from 'baseui/checkbox';
import { ConfigurationOverride } from 'baseui/helpers/overrides';
import { focusRing, focusRingNoGap } from '../../Themes/base/focusRing';
import {
  borderColor,
  borderRadius,
  borderStyle,
  borderWidth,
  marginSize,
  paddingSize,
} from '../../Utilities/utils/Theming';
import { IDummyProps, TSize } from './types';

export const CheckBoxFontSize = {
  mini: 'var(--epods--checkbox-label-mini-font-size)',
  compact: 'var(--epods--checkbox-label-compact-font-size)',
  default: 'var(--epods--checkbox-label-default-font-size)',
  large: 'var(--epods--checkbox-label-large-font-size)',
};

export const CheckBoxLineHeight = {
  mini: 'var(--epods--checkbox-label-mini-line-height)',
  compact: 'var(--epods--checkbox-label-compact-line-height)',
  default: 'var(--epods--checkbox-label-default-line-height)',
  large: 'var(--epods--checkbox-label-large-line-height)',
};

export const CaptionFontSize = {
  mini: 'var(--epods--checkbox-caption-default-size)',
  compact: 'var(--epods--checkbox-caption-default-size)',
  default: 'var(--epods--checkbox-caption-default-size)',
  large: 'var(--epods--checkbox-caption-large-size)',
};

export const CaptionLineHeight = {
  mini: 'var(--epods--checkbox-caption-default-line-height)',
  compact: 'var(--epods--checkbox-caption-default-line-height)',
  default: 'var(--epods--checkbox-caption-default-line-height)',
  large: 'var(--epods--checkbox-caption-large-line-height)',
};

interface ICheckboxDescription {
  'data-epo': string;
  part: string;
  disabled?: string;
  $labelPlacement?: LabelPlacement | undefined;
  $checkboxSize?: TSize;
  $size?: TSize;
  $textDisplayMode?: 'truncated' | 'wrapped' | undefined;
}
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

export const CheckboxDescription = styled<'div', ICheckboxDescription>(
  'div',
  ({ disabled, $labelPlacement, $size = 'default', $checkboxSize = 'default', $textDisplayMode = 'truncated' }) => {
    const isTruncated = $textDisplayMode === 'truncated';
    const isLabelOnLeft = $labelPlacement === 'left';

    return {
      marginLeft: isLabelOnLeft
        ? 'var(--epods--checkbox-label-horizontal-padding)'
        : CheckboxCaptionLeftMargin[$checkboxSize],
      marginBottom: 'var(--epods--space-inset-s)',
      marginRight: isLabelOnLeft ? '42px' : 'var(--epods--checkbox-label-horizontal-padding)',
      textAlign: isLabelOnLeft ? 'right' : 'left',
      lineHeight: CaptionLineHeight[$size],
      fontFamily: 'var(--epods--font-base)',
      fontSize: CaptionFontSize[$size],
      color: disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--checkbox-caption-color)',
      overflow: isTruncated ? 'hidden' : 'visible',
      whiteSpace: isTruncated ? 'nowrap' : 'normal',
      textOverflow: isTruncated ? 'ellipsis' : 'clip',
    };
  }
);

interface ICheckboxIcon {
  children: any;
  className: string;
}

const getCheckboxIconColor = (disabled: boolean, error: boolean, warning: boolean) => {
  if (error) {
    return disabled ? 'var(--epods--checkbox-tickIconErrorDisabled)' : 'var(--epods--checkbox-tickIconError)';
  }
  if (warning) {
    return disabled ? 'var(--epods--checkbox-tickIconWarningDisabled)' : 'var(--epods--checkbox-tickIconWarning)';
  }
  if (disabled) {
    return 'var(--epods--checkbox-tickIconDisabled)';
  }
  return 'var(--epods--color-text-inverted)';
};

export const CheckboxIcon = (disabled = false, error = false, warning = false) => {
  return {
    fill: 'var(--epods--color-text-inverted)',
    color: getCheckboxIconColor(disabled, error, warning),
    fontSize: '16px',
    width: '16px',
    height: '16px',
  };
};

interface ICheckboxCustomIcon {
  isFocused: string;
  disabled: boolean;
  children: React.ReactNode;
  className: string;
  checkmarkIconActive?: string;
  checked?: boolean;
}

export const CheckboxCustomIcon = styled<'i', ICheckboxCustomIcon>(
  'i',
  ({ checked, checkmarkIconActive, isFocused, disabled }) => {
    const colorStatus = checked
      ? checkmarkIconActive || 'var(--epods--checkbox-tickFillSelected)'
      : 'var(--epods--checkbox-tickFill)';
    return {
      width: '16px',
      height: 'var(--epods--line-height-p)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      color: disabled ? 'var(--epods--checkbox-tickFillSelectedDisabled)' : colorStatus,
      fontSize: '22px',
      fontFamily: 'EPO-DS-Custom-Icon-Font-V2, EPO-DS-Icon-Font-V3 !important',
      fontStyle: 'normal',
      lineHeight: 'var(--epods--line-height-h3)',
      verticalAlign: '0',
      cursor: disabled ? 'not-allowed' : 'pointer',
      textShadow:
        isFocused === 'true'
          ? '0 0 2px var(--epods--color-border-focus), 0 0 2px var(--epods--color-border-focus), 0 0 2px var(--epods--color-border-focus), 0 0 2px var(--epods--color-border-focus), 0 0 3px var(--epods--color-border-focus), 0 0 3px var(--epods--color-border-focus)'
          : 'none',
    };
  }
);

export const CheckboxRoot = (props: any, isfocused: boolean) => {
  const alignment = props.labelPlacement === 'left' ? { justifyContent: 'end' } : {};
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
    ...marginSize('var(--epods--checkbox-root-margin-top)', '0', '0', '0'),
    ...paddingSize('var(--epods--checkbox-root-padding-top)', '0', 'var(--epods--checkbox-root-padding-bottom)', '0'),
    ...alignment,
    position: 'relative' as any,
    ...itemList,
    ...itemListHover,
    maxWidth: '100%',
    width: 'fit-content',
  };
};

export const CheckboxLabel = ($disabled: boolean, props: IDummyProps) => {
  const { size = 'default', textDisplayMode = 'truncated', labelPlacement = 'right' } = props;
  const isTruncated = textDisplayMode === 'truncated';

  return {
    paddingLeft: props.children && labelPlacement === 'right' ? 'var(--epods--checkbox-label-padding-left)' : '0',
    paddingRight: props.children && labelPlacement === 'left' ? 'var(--epods--checkbox-label-padding-right)' : '0',
    marginRight: 'var(--epods--checkbox-label-margin-right)',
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

export const CheckboxInput = ($disabled: boolean, checkboxSize: string) => {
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
  WARNING = 'WARNING',
}
export enum PseudoState {
  DEFAULT = 'DEFAULT',
  HOVER = 'HOVER',
  DISABLED = 'DISABLED',
}

export const ALL_STYLES = {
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
        backgroundColor: 'var(--epods--checkbox-tickFillSelectedHover)',
        ...borderColor('var(--epods--checkbox-tickFillSelectedHover)'),
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      },
      [PseudoState.DISABLED]: {
        backgroundColor: 'var(--epods--checkbox-tickFillSelectedDisabled)',
        ...borderColor('var(--epods--color-border-light)'),
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      },
    },
    [FormState.ERROR]: {
      [PseudoState.DEFAULT]: {
        backgroundColor: 'var(--epods--checkbox-tickFillErrorSelected)',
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
    [FormState.WARNING]: {
      [PseudoState.DEFAULT]: {
        backgroundColor: 'var(--epods--checkbox-tickFillWarningSelected)',
        ...borderColor('var(--epods--checkbox-tickBorderWarning)'),
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      },
      [PseudoState.HOVER]: {
        backgroundColor: 'var(--epods--checkbox-tickFillWarning)',
        ...borderColor('var(--epods--checkbox-tickBorderWarning)'),
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      },
      [PseudoState.DISABLED]: {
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
        boxShadow: 'var(--epods--checkbox-tickShadow)',
      },
      [PseudoState.HOVER]: {
        backgroundColor: 'var(--epods--checkbox-tickFillHover)',
        ...borderColor('var(--epods--checkbox-tickBorderHover)'),
        boxShadow: 'var(--epods--checkbox-tickShadow)',
      },
      [PseudoState.DISABLED]: {
        backgroundColor: 'var(--epods--checkbox-tickFillDisabled)',
        ...borderColor('var(--epods--checkbox-tickBorderDisabled)'),
        boxShadow: 'var(--epods--checkbox-tickShadow)',
      },
    },
    [FormState.ERROR]: {
      [PseudoState.DEFAULT]: {
        backgroundColor: 'var(--epods--checkbox-tickFillError)',
        ...borderColor('var(--epods--checkbox-tickBorderError)'),
        boxShadow: 'var(--epods--checkbox-tickShadow)var(--epods--color-bg) 0px 0px 0px 2.01px inset',
      },
      [PseudoState.HOVER]: {
        backgroundColor: 'var(--epods--checkbox-tickFillErrorHover)',
        ...borderColor('var(--epods--checkbox-tickBorderErrorHover)'),
        boxShadow: 'var(--epods--checkbox-tickShadow)',
      },
      [PseudoState.DISABLED]: {
        // Not on DS
      },
    },
    [FormState.WARNING]: {
      [PseudoState.DEFAULT]: {
        backgroundColor: 'var(--epods--checkbox-tickFillWarning)',
        ...borderColor('var(--epods--checkbox-tickBorderWarning)'),
        boxShadow: 'var(--epods--checkbox-tickShadow)var(--epods--color-bg) 0px 0px 0px 2.01px inset',
      },
      [PseudoState.HOVER]: {
        backgroundColor: 'var(--epods--checkbox-tickFillWarningHover)',
        ...borderColor('var(--epods--checkbox-tickBorderWarningHover)'),
        boxShadow: 'var(--epods--checkbox-tickShadow)',
      },
      [PseudoState.DISABLED]: {
        // Not on DS
      },
    },
  },
};

export const CheckboxCheckmark = (
  $isFocused: boolean,
  $isHovered: boolean,
  $disabled: boolean,
  $checked: boolean,
  $isIndeterminate: boolean,
  props,
  checkboxSize: string
): ConfigurationOverride => {
  const state = $checked || $isIndeterminate ? State.CHECKED : State.UNCHECKED;
  const formState = props.error ? FormState.ERROR : props.warning ? FormState.WARNING : FormState.DEFAULT;
  const pseudoState = $disabled ? PseudoState.DISABLED : $isHovered ? PseudoState.HOVER : PseudoState.DEFAULT;
  const styles = ALL_STYLES[state][formState][pseudoState];

  return {
    // override for base web defaults
    ...marginSize(
      props.textDisplayMode == 'truncated' ? '0' : 'var(--epods--checkbox-input-margin-top)',
      '0',
      '0',
      '0'
    ),
    ...paddingSize('0', '0', '0', '0'),
    height: CheckBoxSize[checkboxSize],
    width: CheckBoxSize[checkboxSize],
    alignSelf: props.textDisplayMode == 'truncated' ? 'center' : 'baseline',
    ...borderStyle('solid'),
    ...borderWidth('1px'),
    ...borderColor('transparent'),
    ...borderRadius('var(--epods--border-radius)'),
    ...styles,
    // if it has an error or warning, override focus ring color
    ...(props.error
      ? {
          '--epods--color-bg-primary': 'var(--epods--color-bg-toggle-error)',
        }
      : props.warning
        ? {
            '--epods--color-bg-primary': 'var(--epods--checkbox-tickFillWarningSelected)',
          }
        : {}),
    ...(!$disabled && $isFocused
      ? $checked || $isIndeterminate
        ? // if checked, add the focusring with gap, otherwise, merge inner box
          // shadow on the focusRingNGap
          focusRing
        : {
            ...focusRingNoGap,
            boxShadow: `${styles['boxShadow']}, ${focusRingNoGap.boxShadow}`,
          }
      : {}),
  };
};
