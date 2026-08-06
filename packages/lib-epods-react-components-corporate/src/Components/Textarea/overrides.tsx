import { TextareaOverrides } from 'baseui/textarea';
import { focusRing } from '../../Themes/base/focusRing';
import { TextareaProps } from './types';

export const overrides = (props: TextareaProps): TextareaOverrides => {
  return {
    InputContainer: {
      // Corporate has no hover effect, remove the base hover border-color change
      // and apply the corporate focus ring when focused.
      style: ({ $isFocused }) => ({
        ...($isFocused ? focusRing : {}),
      }),
    },
    Input: {
      style: ({ $disabled }) => ({
        cursor: $disabled || props.disabled ? 'not-allowed' : undefined,
      }),
    },
  };
};
