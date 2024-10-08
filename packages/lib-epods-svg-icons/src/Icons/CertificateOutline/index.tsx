import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const CertificateOutline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CertificateOutline'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M554.667 128l85.333 42.667 85.333-42.667v298.667h-170.667zM725.333 640v85.333l-85.333-42.667-85.333 42.667v-85.333l-85.333-42.667 85.333-42.667v-85.333l85.333 42.667 85.333-42.667v85.333l85.333 42.667zM853.333 896h-682.667c-47.128 0-85.333-38.205-85.333-85.333v0-426.667c0-47.128 38.205-85.333 85.333-85.333v0h298.667v85.333h-298.667v426.667h682.667v-426.667h-42.667v-85.333h42.667c47.128 0 85.333 38.205 85.333 85.333v0 426.667c0 47.128-38.205 85.333-85.333 85.333v0zM469.333 682.667h-256v85.333h256zM384 554.667h-170.667v85.333h170.667zM469.333 426.667h-256v85.333h256z" />
      </SvgIcon>
    );
  })
);
