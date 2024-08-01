import React from 'react';
import * as meta from '../../../meta-data.json';
import { Theme } from '../../../Themes/themeProvider/ThemeProvider';
import { getBaseCustomProps, getFormCustomProps } from '../../../Utilities/types/SharedProps';
import { getHTMLAttributes } from '../../../Utilities/utils/Funtions/data-aria-attrs';
import { MIcon } from '../../Icon';
import {
  CheckboxCheckmark,
  CheckboxCustomIcon,
  CheckboxIcon,
  CheckboxInput,
  CheckboxLabel,
  CheckboxRoot,
} from '../styles';

export const BaseComponentStyling = (props: any, theme: typeof Theme) => {
  const HTMLAttrs = getHTMLAttributes(props);
  const {
    checkmarkIcon,
    checkmarkIconActive,
    autoFocus,
    inputRef,
    labelPlacement,
    isFocused,
    isIndeterminate,
    children,
    error,
    positive,
    ...rest
  } = HTMLAttrs.rest;
  const { size = 'default', checkboxSize = 'default' } = props;
  return {
    Root: {
      style: ({ $theme, $checked, $isFocused }: any) => {
        return CheckboxRoot($theme, props, $checked, $isFocused);
      },
      props: {
        ...getBaseCustomProps(props),
        ...HTMLAttrs.dataProps,
        className: props.className,
        'data-epo': `epo-checkbox-${meta.version}`,
        part: `epo-checkbox-${meta.version}`,
        key: props.key,
      },
    },
    Label: {
      style: ({ $theme, $disabled }: any) => {
        return CheckboxLabel($theme, $disabled, props);
      },
    },
    Checkmark: {
      component: props.checkmarkIcon
        ? ({ $isFocused, $disabled, $checked }: any) => {
            return (
              <CheckboxCustomIcon
                isfocused={$isFocused.toString()}
                disabled={$disabled}
                className={'material-icons'}
                checkmarkiconactive={props.checkmarkIconActive}
                checked={$checked}
              >
                {props.checkmarkIcon}
              </CheckboxCustomIcon>
            );
          }
        : undefined,
      style: ({ $theme, $isFocused, $isHovered, $isActive, $disabled, $checked, $isIndeterminate }: any) => {
        return CheckboxCheckmark(
          $theme,
          $isFocused,
          $isHovered,
          $isActive,
          $disabled,
          $checked,
          $isIndeterminate,
          props,
          checkboxSize
        );
      },
      props: {
        children: (
          <MIcon
            icon={props.checked ? 'check' : props.isIndeterminate ? 'remove' : undefined}
            color="var(--epods--color-text-button)"
            size="18px"
            style={CheckboxIcon(props)}
          />
        ),
      },
    },
    Input: {
      style: ({ $theme, $disabled }: any) => {
        return CheckboxInput($theme, $disabled, checkboxSize);
      },
      props: {
        ...getFormCustomProps(props),
        ...HTMLAttrs.ariaProps,
        ...rest,
        tabIndex: props.tabIndex || 0,
        name: props.name,
      },
    },
  } as any;
};
