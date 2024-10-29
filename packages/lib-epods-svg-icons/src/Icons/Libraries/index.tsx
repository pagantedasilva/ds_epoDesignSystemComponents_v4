import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const Libraries = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Libraries'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M426.667 725.333h341.333v-85.333h-341.333v85.333zM426.667 554.667h341.333v-85.334h-341.333v85.334zM426.667 384h170.667v-85.332h-170.667v85.332zM597.333 853.333h256v-682.667h-512v682.667h256zM938.667 170.667v682.667c0 44.8-40.533 85.333-85.333 85.333h-512c-46.933 0-85.333-37.973-85.333-85.333v-682.667c0-44.8 40.533-85.333 85.333-85.333h512c46.933 0 85.333 37.973 85.333 85.333zM213.333 938.614c0 0-42.667-1.93-42.667-85.281v-682.717c0-64 42.667-85.333 42.667-85.333-128 0-128 42.667-128 85.333v682.717c0 42.667 0 85.281 128 85.281z" />
      </SvgIcon>
    );
  })
);
