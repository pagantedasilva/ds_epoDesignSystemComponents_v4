import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Watch'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M256 512c0-142 114-256 256-256s256 114 256 256-114 256-256 256-256-114-256-256zM854 512c0-108-52-206-130-268l-42-244h-340l-42 244c-80 62-130 160-130 268s50 206 130 268l42 244h340l42-244c78-62 130-160 130-268z"
        />
      </SvgIcon>
    );
  })
);

export const Watch = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Watch'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M256 512c0-142 114-256 256-256s256 114 256 256-114 256-256 256-256-114-256-256zM854 512c0-108-52-206-130-268l-42-244h-340l-42 244c-80 62-130 160-130 268s50 206 130 268l42 244h340l42-244c78-62 130-160 130-268z"
        />
      </SvgIcon>
    );
  })
);
