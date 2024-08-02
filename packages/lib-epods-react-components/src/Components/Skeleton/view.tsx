import React from 'react';
import { Skeleton } from 'baseui/skeleton';
import { mergeOverrides } from 'baseui';
import { Overrides } from 'baseui/overrides';
import { IDummyProps } from './types';

import { overrides as customOverrides } from './overrides';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
  const { overrides, ...rest } = props;

  return (
    <Skeleton
      {...rest}
      ref={ref}
      overrides={
        overrides
          ? mergeOverrides(customOverrides(props) as Overrides<any>, overrides as Overrides<any>)
          : (customOverrides(props) as Overrides<any>)
      }
    ></Skeleton>
  );
});
