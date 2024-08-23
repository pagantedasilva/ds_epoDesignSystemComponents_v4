import { mergeOverrides } from 'baseui';
import { Tab } from 'baseui/tabs-motion';
import React from 'react';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { overrides as customOverrides } from './overrides';
import { IDummyProps } from './types';

type EpoType = IDummyProps & withPermissionsProps;

//TODO: remove/refactor this component tab-motion render issue without tabs */
export const View = React.forwardRef((props: EpoType, ref: any) => {
  const { children, overrides, ...rest } = props;
  return (
    <Tab
      {...rest}
      // ref={ref}  // TODO : not accepted review on the next version
      overrides={overrides ? mergeOverrides(customOverrides(), overrides as any) : customOverrides()}
    >
      {props.allowed ? children : null}
    </Tab>
  );
});
