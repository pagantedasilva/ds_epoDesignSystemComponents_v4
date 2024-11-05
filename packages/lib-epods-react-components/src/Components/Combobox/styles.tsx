import { focusRingNoGap } from '../../Themes/base/focusRing';
import {
  borderColor,
  borderRadius,
  borderStyle,
  borderWidth,
  marginSize,
  paddingSize,
} from '../../Utilities/utils/Theming';
import { IDummyProps } from './types';

export const rootStyle = () => {
  return {
    fontSize: 'var(--epods--font-size-p)',
    fontFamily: 'var(--epods--font-base)',
    color: 'var(--epods--color-text-primary)'
  };
};

export const comboboxStatusStyle = (
  $error: boolean,
  $positive: boolean,
  $isFocused: boolean,
  $disabled: boolean,
  readOnly: boolean
) => {
  const focusCrtl = $isFocused
    ? {
        backgroundColor: 'var(--epods--color-bg-input)',
        ...borderColor('transparent !important'),
        ...focusRingNoGap,
      }
    : {};

  const errorCrtl = $error
    ? {
        backgroundColor: 'var(--epods--color-signal-error-bg)',
        ...borderColor('var(--epods--color-signal-error-border)'),
      }
    : {};

  const positiveCrtl = $positive
    ? {
        backgroundColor: 'var(--epods--color-signal-success-bg)',
        ...borderColor('var(--epods--color-signal-success-border)'),
      }
    : {};

  const readonlyCtrl = readOnly
    ? {
        backgroundColor: 'var(--epods--color-bg-input-readonly)',
        ...borderColor('var(--epods--color-border)'),
      }
    : {};

  const defaultCrtl = {
    backgroundColor: 'var(--epods--color-bg-input)',
    ...borderColor($disabled ? 'var(--epods--color-border-light)' : 'var(--epods--color-border)'),
    ...borderStyle('solid'),
    ':hover': {
      ...borderColor($disabled ? 'var(--epods--color-border-light)' : 'var(--epods--color-border-active)'),
    }
  };

  return {
    ...{
      ...borderRadius('var(--epods--border-radius)'),
      ...borderWidth('var(--epods--border-width)'),
    },
    ...defaultCrtl,
    ...positiveCrtl,
    ...readonlyCtrl,
    ...focusCrtl,
    ...errorCrtl,
  };
};

export const InputDefaultSize = {
  lineHeight: 'var(--epods--dropdown-input-size-default)',
  height: 'var(--epods--dropdown-input-size-default)',
};

export const inputSizesStyle = (props: IDummyProps) => {
  const _size = props.size || 'default';
  return {
    fontSize: 'var(--epods--dropdown-' + _size + '-font-size)',
    fontFamily: 'var(--epods--font-base)',
    height: 'var(--epods--dropdown-' + _size + '-height)',
    color: 'var(--epods--color-text-primary)',
  };
};

export const popOverBodyStyle = () => {
  return {
    zIndex: 100,
    marginTop: 'var(--epods--space-inset-s)',
    boxShadow: 'var(--epods--box-shadow-third-bottom)',
    ...borderRadius('var(--epods--border-radius)'),
    ...borderStyle('solid'),
    ...borderWidth('var(--epods--border-width)'),
    ...borderColor('var(--epods--color-border-light)'),
    backgroundColor: 'var(--epods--color-bg-third-elevation)',
    overflow: 'hidden',
    ...paddingSize(
      'var(--epods--dropdown-popover-padding-v)',
      '0',
      'calc(var(--epods--dropdown-popover-padding-v) - 5px)',
      '0'
    ),
  };
};

export const optionContentStyle = ($isSelected: boolean, rest: any, props: any) => {
  const _size = props.size || 'default';
  const isSelectedValue =  rest?.children === props.value;

  return {
    ...marginSize('0', '0', '5px', '0'),
    ...paddingSize(
      '0',
      'var(--epods--dropdown-popover-option-padding-h)',
      '0',
      'var(--epods--dropdown-popover-option-padding-h)'
    ),
    display: 'flex',
    alignItems: 'center',
    fontFamily: isSelectedValue ? 'var(--epods--font-base-semibold)' : 'var(--epods--font-base)',
    height: 'var(--epods--list-item-' + _size + '-height)',
    fontWeight: '100',
    marginLeft: 'var(--epods--dropdown-popover-padding-h)',
    marginRight: 'var(--epods--dropdown-popover-padding-h)',
    fontSize: 'var(--epods--dropdown-' + _size + '-font-size)',
    cursor: props.disabled ? 'default' : 'pointer',
    color: 'var(--epods--color-text-primary)',
    ...borderWidth('var(--epods--border-width)'),
    ...borderStyle('solid'),
    ...borderColor($isSelected ? 'var(--epods--color-border-active)' : 'transparent'),
    backgroundColor: isSelectedValue ? 'var(--epods--color-bg-active)' : 'transparent',
    ':active': {
      backgroundColor: 'var(--epods--color-bg-active)'
    },
    ':hover': {
      ...borderColor('var(--epods--color-border-active)'),
      backgroundColor: isSelectedValue ? 'var(--epods--color-bg-active)' : 'transparent'
    },
    ...borderRadius('var(--epods--border-radius)'),
  };
};
