import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LightMode'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M152 232l76 78 60-60-76-78zM470 66v126h84v-126h-84zM512 790c142 0 256-114 256-256s-114-256-256-256-256 114-256 256 114 256 256 256zM854 576h128v-86h-128v86zM736 250l60 58 76-76-60-60zM872 834l-76-76-60 60 76 76zM554 1000v-126h-84v126h84zM170 576v-86h-128v86h128zM288 818l-60-60-76 76 60 60z"
        />
      </SvgIcon>
    );
  })
);

export const LightMode = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LightMode'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M152 232l76 78 60-60-76-78zM470 66v126h84v-126h-84zM512 790c142 0 256-114 256-256s-114-256-256-256-256 114-256 256 114 256 256 256zM854 576h128v-86h-128v86zM736 250l60 58 76-76-60-60zM872 834l-76-76-60 60 76 76zM554 1000v-126h-84v126h84zM170 576v-86h-128v86h128zM288 818l-60-60-76 76 60 60z"
        />
      </SvgIcon>
    );
  })
);
