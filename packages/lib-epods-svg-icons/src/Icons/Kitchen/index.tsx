import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Kitchen'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M342 512h84v-214h-84v214zM342 810h84v-128h-84v128zM768 640v214h-512v-214h512zM768 170v386h-512v-386h512zM768 938c46 0 86-36 86-84v-684c0-46-40-84-86-84h-512c-46 0-86 38-86 84v684c0 48 40 84 86 84h512z"
        />
      </SvgIcon>
    );
  })
);

export const Kitchen = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Kitchen'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M342 512h84v-214h-84v214zM342 810h84v-128h-84v128zM768 640v214h-512v-214h512zM768 170v386h-512v-386h512zM768 938c46 0 86-36 86-84v-684c0-46-40-84-86-84h-512c-46 0-86 38-86 84v684c0 48 40 84 86 84h512z"
        />
      </SvgIcon>
    );
  })
);
