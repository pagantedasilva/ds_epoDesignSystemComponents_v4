import { mergeOverrides } from 'baseui';
import { Input } from 'baseui/input';
import React, { ReactNode } from 'react';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { MIcon } from '../Icon';
import { overrides as customOverrides } from './overrides';
import { IDummyProps, SIZE } from './types';

const IconEnhancer = (icon: ReactNode, size?: keyof typeof SIZE, disabled?: boolean) => {
  const _iconSize =
    size === 'large' ? 'var(--epods--button-large-icon-size)' : 'var(--epods--button-default-icon-size)';

  return (
    <MIcon
      icon={icon}
      size={_iconSize}
      color={disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)'}
      aria-hidden="true"
      focusable={false}
    />
  );
};

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
  // Input component is not using disableFocusRing prop
  // TODO: refactor overrides to use it instead of including it in rest
  const { overrides, size = 'default', disableFocusRing, ...rest } = props;
  const HTMLAttrs = getHTMLAttributes({ ...rest, size });

  return (
    <Input
      inputRef={ref}
      {...rest}
      autoComplete="off"
      size={size}
      overrides={
        overrides
          ? mergeOverrides(
              customOverrides(
                { ...{ ...rest, size }, disableFocusRing },
                HTMLAttrs.dataProps,
                HTMLAttrs.ariaProps,
                HTMLAttrs.rest
              ),
              overrides
            )
          : customOverrides(
              { ...{ ...rest, size }, disableFocusRing },
              HTMLAttrs.dataProps,
              HTMLAttrs.ariaProps,
              HTMLAttrs.rest
            )
      }
      endEnhancer={props.iconAfter ? IconEnhancer(props.iconAfter, props.size, props.disabled) : props.endEnhancer}
      startEnhancer={
        props.iconBefore ? IconEnhancer(props.iconBefore, props.size, props.disabled) : props.startEnhancer
      }
    />
  );
});
