import React from 'react';
import { ProgressSteps as ProgressStepsBW } from 'baseui/progress-steps';
import { IDummyProps } from './types';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { overrides } from './overrides';

type EpoType = IDummyProps & withPermissionsProps;

export const View: React.FC<EpoType> = (props: EpoType) => {
  return (
    <>
      {props.displayMode === 1 && props.allowed === false ? null : (
        <ProgressStepsBW {...props} overrides={overrides}>
          {props.children}
        </ProgressStepsBW>
      )}
    </>
  );
};
