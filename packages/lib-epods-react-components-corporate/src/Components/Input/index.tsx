import React from 'react';

import { Input as BaseInput } from '@epo/epods-react-components/lib/Components/Input';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { rootStyles } from './styles';
import { InputProps } from './types';
import { overrides as currentOverrides } from './overrides';
import { mergeOverrides } from 'baseui';

export const Input = React.forwardRef((props: InputProps & { onlyIcon?: boolean }, ref) => {
  const { overrides, children, disableFocusRing, error, positive, ...rest } = props;

  return (
    <BaseInput
      {...rest}
      ref={ref}
      error={error}
      positive={positive}
      disableFocusRing={disableFocusRing}
      size="default"
      overrides={overrides ? mergeOverrides(currentOverrides(props), overrides as any) : currentOverrides(props)}
    >
      {!props.onlyIcon && children}
    </BaseInput>
  );
});
