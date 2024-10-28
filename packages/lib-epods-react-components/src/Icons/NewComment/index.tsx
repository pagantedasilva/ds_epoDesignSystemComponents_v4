import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NewComment'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M85.333 726.187v-384.853c0-46.933 38.4-85.333 85.333-85.333h597.333l170.667-170.667v768c0 46.933-38.4 85.333-85.333 85.333h-430.933c2.56-13.653 4.267-28.16 4.267-42.667 0-117.76-95.573-213.333-213.333-213.333-48.213 0-92.16 16.64-128 43.52zM341.333 896c0-70.827-57.173-128-128-128s-128 57.173-128 128c0 70.827 57.173 128 128 128s128-57.173 128-128z"
        />
      </SvgIcon>
    );
  })
);

export const NewComment = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NewComment'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M85.333 726.187v-384.853c0-46.933 38.4-85.333 85.333-85.333h597.333l170.667-170.667v768c0 46.933-38.4 85.333-85.333 85.333h-430.933c2.56-13.653 4.267-28.16 4.267-42.667 0-117.76-95.573-213.333-213.333-213.333-48.213 0-92.16 16.64-128 43.52zM341.333 896c0-70.827-57.173-128-128-128s-128 57.173-128 128c0 70.827 57.173 128 128 128s128-57.173 128-128z"
        />
      </SvgIcon>
    );
  })
);
