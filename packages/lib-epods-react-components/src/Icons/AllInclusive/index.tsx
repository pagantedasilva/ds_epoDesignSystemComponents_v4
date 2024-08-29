import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AllInclusive'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M794 742c128 0 230-104 230-230s-102-230-230-230c-62 0-120 24-164 68l-54 48 64 56 50-42c30-30 66-44 104-44 80 0 144 64 144 144s-64 144-144 144c-38 0-74-14-102-42-60.266-53.067-120.945-105.722-180-160l-120-106c-42-42-100-66-162-66-128 0-230 104-230 230s102 230 230 230c62 0 120-24 164-68l54-48-66-56-48 42c-30 30-66 44-104 44-80 0-144-64-144-144s64-144 144-144c38 0 74 14 102 42 60.266 53.067 120.945 105.722 180 160l120 106c42 42 100 66 162 66z"
        />
      </SvgIcon>
    );
  })
);

export const AllInclusive = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AllInclusive'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M794 742c128 0 230-104 230-230s-102-230-230-230c-62 0-120 24-164 68l-54 48 64 56 50-42c30-30 66-44 104-44 80 0 144 64 144 144s-64 144-144 144c-38 0-74-14-102-42-60.266-53.067-120.945-105.722-180-160l-120-106c-42-42-100-66-162-66-128 0-230 104-230 230s102 230 230 230c62 0 120-24 164-68l54-48-66-56-48 42c-30 30-66 44-104 44-80 0-144-64-144-144s64-144 144-144c38 0 74 14 102 42 60.266 53.067 120.945 105.722 180 160l120 106c42 42 100 66 162 66z"
        />
      </SvgIcon>
    );
  })
);
