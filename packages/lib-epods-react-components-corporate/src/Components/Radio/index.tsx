import { Radio as BaseRadio } from '@epo/epods-react-components/lib/Components/Radio';
import React from 'react';
import { focusRing } from '../../Themes/base/focusRing';
import { mergeOverrides } from 'baseui';
import { RadioProps } from './types';

export const Radio = React.forwardRef((props: RadioProps, ref: any) => {
  const customOverrides = {
    RadioMarkOuter: {
      style: ({ $isFocused }) => ({
        ...($isFocused ? focusRing : {}),
      }),
    },
  };

  return (
    <BaseRadio
      {...props}
      ref={ref}
      size="default"
      overrides={props.overrides ? mergeOverrides(customOverrides, props.overrides) : customOverrides}
    />
  );
});
