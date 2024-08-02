import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LineTool'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M876.945 876.943c-25.406 25.406-66.598 25.406-92.007 0s-25.406-66.596 0-92.007c25.406-25.406 66.598-25.406 92.007 0s25.406 66.596 0 92.007zM781.041 719.711l-476.752-476.752-61.334 61.333 476.752 476.755 61.334-61.334zM147.056 239.058c25.406 25.408 66.596 25.408 92.005 0 25.406-25.406 25.406-66.592 0-92s-66.596-25.408-92.005 0c-25.406 25.406-25.406 66.592 0 92z"
        />
      </SvgIcon>
    );
  })
);

export const LineTool = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LineTool'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M876.945 876.943c-25.406 25.406-66.598 25.406-92.007 0s-25.406-66.596 0-92.007c25.406-25.406 66.598-25.406 92.007 0s25.406 66.596 0 92.007zM781.041 719.711l-476.752-476.752-61.334 61.333 476.752 476.755 61.334-61.334zM147.056 239.058c25.406 25.408 66.596 25.408 92.005 0 25.406-25.406 25.406-66.592 0-92s-66.596-25.408-92.005 0c-25.406 25.406-25.406 66.592 0 92z"
        />
      </SvgIcon>
    );
  })
);
