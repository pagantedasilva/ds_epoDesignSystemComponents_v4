import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AddAlert'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 468v86h-128v128h-84v-128h-128v-86h128v-128h84v128h128zM806 306l90-90v-46h-768v46l90 90v248c0 138 96 256 226 286v30c0 38 30 68 68 68s68-30 68-68v-30c130-30 226-148 226-286v-248zM428 128h168c0-46-38-86-84-86s-84 40-84 86z"
        />
      </SvgIcon>
    );
  })
);

export const AddAlert = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AddAlert'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 468v86h-128v128h-84v-128h-128v-86h128v-128h84v128h128zM806 306l90-90v-46h-768v46l90 90v248c0 138 96 256 226 286v30c0 38 30 68 68 68s68-30 68-68v-30c130-30 226-148 226-286v-248zM428 128h168c0-46-38-86-84-86s-84 40-84 86z"
        />
      </SvgIcon>
    );
  })
);
