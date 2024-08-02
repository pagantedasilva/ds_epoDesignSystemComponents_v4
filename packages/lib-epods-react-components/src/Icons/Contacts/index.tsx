import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Contacts'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 298v64c0 72-142 108-214 108s-214-36-214-108v-64h428zM512 736c-52 0-96-44-96-96s44-96 96-96 96 44 96 96-44 96-96 96zM854 854c46 0 84-40 84-86v-512c0-46-38-86-84-86h-684c-46 0-84 40-84 86v512c0 46 38 86 84 86h684zM170 0v86h684v-86h-684zM854 1024v-86h-684v86h684z"
        />
      </SvgIcon>
    );
  })
);

export const Contacts = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Contacts'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 298v64c0 72-142 108-214 108s-214-36-214-108v-64h428zM512 736c-52 0-96-44-96-96s44-96 96-96 96 44 96 96-44 96-96 96zM854 854c46 0 84-40 84-86v-512c0-46-38-86-84-86h-684c-46 0-84 40-84 86v512c0 46 38 86 84 86h684zM170 0v86h684v-86h-684zM854 1024v-86h-684v86h684z"
        />
      </SvgIcon>
    );
  })
);
