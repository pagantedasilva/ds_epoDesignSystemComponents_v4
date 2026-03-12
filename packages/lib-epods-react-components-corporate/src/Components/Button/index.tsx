import React, { ReactNode } from 'react';
import { Button as BaseButton } from '@epo/epods-react-components/lib/Components/Button';
import { ButtonProps, SHAPE, BUTTON_SIZE, ICON_BUTTON_SIZE } from './types';
import { overrides } from './overrides';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { getIconSize } from './styles';
import { mergeOverrides } from 'baseui';

export const Button = React.forwardRef((props: ButtonProps, ref) => {
  const {
    children,
    size = 'medium',
    iconBefore,
    onlyIcon,
    iconAfter,
    shape = 'rounded',
    overrides: customOverrides,
    ...rest
  } = props;

  const renderIcon = (icon: ReactNode | string) =>
    typeof icon === 'string' ? (
      <MIcon icon={icon} size={`var(--epods--button-${getIconSize(onlyIcon, size)}-icon-size)`} />
    ) : (
      icon
    );

  return (
    <BaseButton
      ref={ref}
      size={onlyIcon ? ICON_BUTTON_SIZE[size] : BUTTON_SIZE[size]}
      shape={SHAPE[shape]}
      {...(iconBefore && { startEnhancer: renderIcon(iconBefore) })}
      {...(iconAfter && { endEnhancer: renderIcon(iconAfter) })}
      overrides={mergeOverrides(overrides(props), customOverrides)}
      {...rest}
    >
      {!onlyIcon && <span className="pl-xxs pr-xxs">{children}</span>}
    </BaseButton>
  );
});
