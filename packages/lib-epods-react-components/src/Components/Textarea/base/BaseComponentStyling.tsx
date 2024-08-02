import { getBaseCustomProps, getFormCustomProps } from '../../../Utilities/types/SharedProps';
import { getHTMLAttributes } from '../../../Utilities/utils/Funtions/data-aria-attrs';
import {
  TextareaBaseStyle,
  TextareaBaseFontStyle,
  TextareaEpoCustoms,
  TextareaDisabledInputStyles,
  TextareaSpacing,
} from '../styles';
import * as meta from '../../../meta-data.json';
import { TextareaProps as BaseUITextareaProps } from 'baseui/textarea';
import { IDummyProps } from '../types';

export const BaseComponentStyling = (props: BaseUITextareaProps) => {
  const HTMLAttrs = getHTMLAttributes(props);
  const { autoFocus, onFocus, inputRef, children, resizable, error, positive, disabled, ...rest } = HTMLAttrs.rest;
  return {
    Input: {
      props: {
        ...getFormCustomProps(props),
        ...HTMLAttrs.ariaProps,
        ...rest,
        name: props.name,
        tabIndex: 0,
      },
      style: ({ $theme, $disabled }: any) => {
        return {
          ...(TextareaBaseFontStyle($theme, props) as any),
          ...TextareaDisabledInputStyles($theme, $disabled || disabled),
          ...TextareaSpacing($theme, props),
        };
      },
    },
    InputContainer: {
      props: {
        ...getBaseCustomProps(props),
        ...HTMLAttrs.dataProps,
        'data-epo': `epo-textarea-${meta.version}`,
        part: `epo-textarea-${meta.version}`,
        tabIndex: 0,
      },
      style: ({ $theme, $isFocused, $error, $positive }: any) => {
        return {
          ...TextareaBaseFontStyle($theme, props),
          ...TextareaBaseStyle($theme, props as IDummyProps, $isFocused),
          ...TextareaEpoCustoms({ $theme, $isFocused, $error, $positive, warning: false }, props as IDummyProps),
        };
      },
    },
  };
};
