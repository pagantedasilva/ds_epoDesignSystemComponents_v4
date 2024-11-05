import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const Gripper = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Gripper'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M926.672 711.729c15.995-15.996 15.995-41.93 0-57.926l-556.474-556.472c-15.996-15.999-41.93-15.999-57.926 0-15.996 15.995-15.996 41.927 0 57.926l556.474 556.472c15.995 15.996 41.931 15.996 57.926 0zM926.672 384.051c15.995-15.999 15.995-41.931 0-57.93l-228.794-228.79c-15.995-15.999-41.931-15.999-57.926 0-15.995 15.995-15.995 41.927 0 57.926l228.794 228.794c15.995 15.995 41.931 15.995 57.926 0z" />
      </SvgIcon>
    );
  })
);
