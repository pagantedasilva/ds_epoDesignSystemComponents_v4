import { radiogroupOverrides } from '@epo/epods-react-components/lib/Components/Radio-group/overrides';
import { mergeOverrides } from 'baseui';
import { RadioGroup } from 'baseui/radio';
import React from 'react';
import { RadioGroupProps } from './types';
import { Overrides } from 'baseui/overrides';

export const View = React.forwardRef((props: RadioGroupProps, ref: any) => {
  const { overrides, ...rest } = props;

  return (
    <RadioGroup
      {...rest}
      ref={ref}
      overrides={
        overrides
          ? mergeOverrides(radiogroupOverrides(rest) as Overrides<unknown>, overrides as Overrides<unknown>)
          : (radiogroupOverrides(rest) as Overrides<unknown>)
      }
    >
      {props.children}
    </RadioGroup>
  );
});
