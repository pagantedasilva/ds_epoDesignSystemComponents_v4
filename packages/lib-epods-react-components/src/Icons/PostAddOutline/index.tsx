import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PostAddOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M725.333 203.947h-512v521.387h298.667v85.333h-298.667c-46.933 0-85.333-38.4-85.333-85.333v-512c0-46.933 38.4-85.333 85.333-85.333h512c46.933 0 85.333 38.4 85.333 85.333v298.667h-85.333v-308.053zM810.667 938.667h-85.333v-128h-128c0.427-0.427 0-85.333 0-85.333h128v-127.573c0.427-0.427 85.333 0 85.333 0v127.573h128v85.333h-128v128zM298.667 640h341.333v-85.333h-341.333v85.333zM298.667 512v-85.333h341.333v85.333h-128zM298.667 384h341.333v-85.333h-341.333v85.333z"
        />
      </SvgIcon>
    );
  })
);

export const PostAddOutline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PostAddOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M725.333 203.947h-512v521.387h298.667v85.333h-298.667c-46.933 0-85.333-38.4-85.333-85.333v-512c0-46.933 38.4-85.333 85.333-85.333h512c46.933 0 85.333 38.4 85.333 85.333v298.667h-85.333v-308.053zM810.667 938.667h-85.333v-128h-128c0.427-0.427 0-85.333 0-85.333h128v-127.573c0.427-0.427 85.333 0 85.333 0v127.573h128v85.333h-128v128zM298.667 640h341.333v-85.333h-341.333v85.333zM298.667 512v-85.333h341.333v85.333h-128zM298.667 384h341.333v-85.333h-341.333v85.333z"
        />
      </SvgIcon>
    );
  })
);
