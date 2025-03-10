import React from 'react';
import { Button as BaseButton } from '@epo/epods-react-components/lib/Components/Button';
import { ButtonProps, SHAPE, BUTTON_SIZE, ICON_BUTTON_SIZE } from './types';
import { overrides } from './overrides';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';

export const Button = React.forwardRef((props: ButtonProps, ref) => {
  const { children, size = 'medium', iconBefore, onlyIcon, iconAfter, shape = 'rounded', ...rest } = props;

  const renderIcon = (icon: string) => (
    <MIcon icon={icon} size={`var(--epods--button-${onlyIcon && size === 'tiny' ? 'mini' : 'default'}-icon-size)`} />
  );

  return (
    <BaseButton
      ref={ref}
      size={onlyIcon ? ICON_BUTTON_SIZE[size] : BUTTON_SIZE[size]}
      shape={SHAPE[shape]}
      {...(iconBefore && { startEnhancer: renderIcon(iconBefore) })}
      {...(iconAfter && { endEnhancer: renderIcon(iconAfter) })}
      overrides={{ ...overrides(props) }}
      {...rest}
    >
      {!onlyIcon && children}
    </BaseButton>
  );
});
