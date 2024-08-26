import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocalLaundryService'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 170c142 0 256 114 256 256s-114 256-256 256-256-114-256-256 114-256 256-256zM298 854c-24 0-42-20-42-44s18-42 42-42 44 18 44 42-20 44-44 44zM426 854c-24 0-42-20-42-44s18-42 42-42 44 18 44 42-20 44-44 44zM768 938c48 0 86-36 86-84v-684c0-48-38-84-86-84h-512c-48 0-86 36-86 84v684c0 48 38 84 86 84h512zM392 306l240 242c66-66 66-176 0-242s-174-66-240 0z"
        />
      </SvgIcon>
    );
  })
);

export const LocalLaundryService = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocalLaundryService'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 170c142 0 256 114 256 256s-114 256-256 256-256-114-256-256 114-256 256-256zM298 854c-24 0-42-20-42-44s18-42 42-42 44 18 44 42-20 44-44 44zM426 854c-24 0-42-20-42-44s18-42 42-42 44 18 44 42-20 44-44 44zM768 938c48 0 86-36 86-84v-684c0-48-38-84-86-84h-512c-48 0-86 36-86 84v684c0 48 38 84 86 84h512zM392 306l240 242c66-66 66-176 0-242s-174-66-240 0z"
        />
      </SvgIcon>
    );
  })
);
