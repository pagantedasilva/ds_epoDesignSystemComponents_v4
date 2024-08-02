import React from 'react';

import { Button as BaseButton } from '@epo/epods-react-components/src/Components/Button';
import { buttonStyles } from './styles';
import { ButtonProps } from './types';

export const Button = React.forwardRef((props: ButtonProps & { onlyIcon?: boolean }, ref) => {
  const { children, size = 'default', ...rest } = props;

  const _buttonStyles = buttonStyles(props);

  return (
    <BaseButton
      {...rest}
      ref={ref}
      size={size}
      overrides={{
        BaseButton: {
          style: {
            ..._buttonStyles.onlyIconsWidth,
            ..._buttonStyles.roundedIconButton,
            justifyContent: 'center',
          },
        },
        ...props.overrides,
      }}
    >
      {!props.onlyIcon && children}
    </BaseButton>
  );
});
