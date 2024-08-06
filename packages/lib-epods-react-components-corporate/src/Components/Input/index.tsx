import { Input as BaseInput } from '@epo/epods-react-components/src/Components/Input';
import { mergeOverrides } from 'baseui';
import React from 'react';
import { overrides as currentOverrides } from './overrides';
import { InputProps } from './types';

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
