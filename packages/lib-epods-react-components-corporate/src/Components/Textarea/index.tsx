import { Textarea as BaseTextarea } from '@epo/epods-react-components/lib/Components/Textarea';
import { mergeOverrides } from 'baseui';
import React from 'react';
import { overrides as customOverrides } from './overrides';
import { TextareaProps } from './types';

export const Textarea = React.forwardRef((props: TextareaProps, ref) => {
  const { children, resizable = true, overrides, ...rest } = props;

  return (
    <BaseTextarea
      {...rest}
      ref={ref}
      resizable={resizable}
      size="default"
      overrides={mergeOverrides(customOverrides(props), overrides ?? {})}
    ></BaseTextarea>
  );
});
