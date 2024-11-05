import React from 'react';
import { getBaseCustomProps, getFormCustomProps } from '../../Utilities/types/SharedProps';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import meta from '../../meta-data.json';
import {
  comboboxStatusStyle,
  optionContentStyle,
  inputSizesStyle,
  popOverBodyStyle,
  rootStyle
} from './styles';
import { IDummyProps } from './types';

export const overrides = (
  props: IDummyProps,
  positive: boolean,
  isFocused: boolean
) => {
  const HTMLAttrs = getHTMLAttributes(props);

  return {
    Root: {
      style: () => {
        return { ...rootStyle() };
      },
      props: {
        ...getBaseCustomProps(props),
        ...HTMLAttrs.dataProps,
        className: props.className,
        'data-epo': `epo-combobox-root-${meta.version}`,
        'data-testid': `epo-combobox-root-${meta.version}`,
      },
    },
    Input: {
      props: {
        overrides: {
          Root: {
            style: () => {
              return {
                ...inputSizesStyle(props),
                borderStyle: 'none',
                cursor: 'pointer',
              };
            },
            props: {
              ...getFormCustomProps(props),
              ...HTMLAttrs.ariaProps,
              tabIndex: props.tabIndex || 0,
              'data-epo': `epo-combobox-input-${meta.version}`,
            },
          },
        },
      },
    },
    Popover: {
      props: {
        ...props.PopoverProps,
        overrides: {
          Body: {
            style: () => ({
              ...popOverBodyStyle(),
            }),
            props: {
              ...props.PopoverBodyProps,
              'data-epo': `epo-combobox-popover-${meta.version}`,
              part: `epo-combobox-popover-${meta.version}`,
            },
          },
        },
      },
    },
    ListItem: {
      style: ({ $isSelected, ...rest }) => {
        return {
          ...optionContentStyle($isSelected, rest, props),
          ...props.ListItemStyle
        };
      },
      props: {
        'data-epo': `epo-combobox-option-${meta.version}`,
      },
    },
    ListBox: {
      style: () => {
        return {
          boxShadow: 'none',
          backgroundColor: 'var(--epods--color-bg-third-elevation)',
          ...props.ListBoxStyle,
        };
      },
      props: { 'data-epo': `epo-combobox-${meta.version}`, part: `epo-combobox-${meta.version}` },
    },
    InputContainer: {
      style: ({ $error, $disabled }) => ({
        ...comboboxStatusStyle($error, positive, isFocused, $disabled, !!props.readOnly),
        ...props.InputContainerStyle,
        cursor: 'pointer',
      }),
      props: {
        role: 'listbox',
        'data-epo': `epo-combobox-${meta.version}`,
        part: `epo-combobox-${meta.version}`,
        'aria-label': `Selected ${props.value ?? ''}.`,
      },
    },
  };
};
