import React from 'react';
import { Skeleton as BaseSkeleton } from '@epo/epods-react-components/lib/Components/Skeleton';
import { mergeOverrides } from 'baseui';
import { IDummyProps } from '@epo/epods-react-components/lib/Components/Skeleton/types';
import { overrides as customOverrides } from '@epo/epods-react-components/lib/Components/Skeleton/overrides';

export const View = React.forwardRef((props: IDummyProps, ref: React.Ref<HTMLDivElement>) => {
  const { overrides, ...rest } = props;

  return (
    <BaseSkeleton
      {...rest}
      ref={ref}
      overrides={overrides ? mergeOverrides(customOverrides(props), overrides) : customOverrides(props)}
    />
  );
});
