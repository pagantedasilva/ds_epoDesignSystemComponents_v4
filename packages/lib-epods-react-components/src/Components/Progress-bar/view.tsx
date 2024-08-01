import React from 'react';
import { ProgressBar } from 'baseui/progress-bar';
import { IDummyProps } from './types';
import { overrides as customOverrides } from './overrides';
import { mergeOverrides } from 'baseui';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
  const { overrides, infinite = false, steps = 1, minValue = 0, successValue = 100, size = 'small', ...rest } = props;
  const showLabel = props.showLabel && props.size !== 'large';
  const maxValue = props.maxValue ?? props.successValue;
  return (
    <ProgressBar
      ref={ref}
      {...rest}
      infinite={infinite}
      steps={steps}
      maxValue={maxValue}
      minValue={minValue}
      showLabel={showLabel}
      size={size}
      overrides={overrides ? mergeOverrides(customOverrides(props), overrides) : customOverrides(props)}
    />
  );
});
