import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Wrench'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M968 214c18-12 18-42-4-60l-98-98c-18-18-42-18-60 0l-388 388c-98-38-212-18-294 64-86 86-108 214-56 316l188-184 128 128-184 184c102 46 230 30 316-56 82-82 102-196 64-294z"
        />
      </SvgIcon>
    );
  })
);

export const Wrench = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Wrench'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M968 214c18-12 18-42-4-60l-98-98c-18-18-42-18-60 0l-388 388c-98-38-212-18-294 64-86 86-108 214-56 316l188-184 128 128-184 184c102 46 230 30 316-56 82-82 102-196 64-294z"
        />
      </SvgIcon>
    );
  })
);
