import React from 'react';

import { Button as BaseButton } from '@epo/epods-react-components/lib/Components/Button';
import { ButtonProps } from './types';
import { overrides as customOverrides } from './overrides';
import { mergeOverrides } from 'baseui';

export const Button = React.forwardRef((props: ButtonProps & { onlyIcon?: boolean }, ref) => {
  const { children, overrides, size = 'default', ...rest } = props;

  return (
    <BaseButton
      {...rest}
      ref={ref}
      size={size}
      overrides={overrides ? mergeOverrides(customOverrides(props), overrides as any) : customOverrides(props)}
    >
      {!props.onlyIcon && children}
    </BaseButton>
  );
});
