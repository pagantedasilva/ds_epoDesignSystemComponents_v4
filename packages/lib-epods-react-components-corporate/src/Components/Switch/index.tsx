import React from 'react';
import { Toggle as BaseToggle } from '@epo/epods-react-components/lib/Components/Toggle';
import { SwitchProps } from './types';
import { mergeOverrides } from 'baseui';
import { toggleOverrides } from './overrides';

export const Switch = React.forwardRef((props: SwitchProps, ref) => {
  const { children, id, labelPlacement = 'left', overrides, ...rest } = props;

  return (
    <BaseToggle
      {...rest}
      id={id}
      ref={ref}
      toggleSize="default"
      labelPlacement={labelPlacement}
      overrides={
        overrides ? mergeOverrides(toggleOverrides(labelPlacement), overrides) : toggleOverrides(labelPlacement)
      }
    >
      {children}
    </BaseToggle>
  );
});
