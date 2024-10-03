import React from 'react';
import { ProgressBar } from 'baseui/progress-bar';
import { IDummyProps } from './types';
import { overrides as customOverrides } from './overrides';
import { mergeOverrides } from 'baseui';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
  const { overrides, infinite = false, steps = 1, minValue = 0, successValue = 100, size = 'small', ...rest } = props;
  const maxValue = props.maxValue ?? props.successValue;
  const HTMLAttrs = getHTMLAttributes(props);
  const showLabelOutside = props.showLabel && !(props.size === 'large' && !props.outsideLabel);

  return (
    <ProgressBar
      ref={ref}
      {...rest}
      showLabel={showLabelOutside}
      infinite={infinite}
      steps={steps}
      maxValue={maxValue}
      minValue={minValue}
      size={size}
      overrides={
        overrides
          ? mergeOverrides(customOverrides(props, HTMLAttrs), overrides as any)
          : customOverrides(props, HTMLAttrs)
      }
    />
  );
});
