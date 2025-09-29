import { StyleObject } from 'src/Themes';
import { SearchFieldProps } from './types';
import { focusRing } from '../../Themes/base/focusRing';

export const rootStyles = (props: SearchFieldProps, isInputFocused: boolean): StyleObject => {
  return {
    ...(props.size === 'large'
      ? { height: 'var(--epods--searchfield-root-height-large)' }
      : { height: 'var(--epods--searchfield-root-height-medium)' }),
    display: 'flex',
    borderRadius: 'var(--epods--searchfield-root-border-radius)',
    ...(isInputFocused ? { ...focusRing } : {}),
  };
};

export const inputRootStyles = (): StyleObject => {
  return {
    height: '100%',
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
  };
};
