import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Camera'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M420 96c68.709 118.625 136.494 238.172 206 356l156-270c-74-60-168-96-270-96-32 0-62 4-92 10zM104 384h414l-158-270c-122 46-216 146-256 270zM198 800c71.999-124.667 143.587-249.746 216-374h-320c-6 28-8 56-8 86 0 112 42 212 112 288zM930 598c6-28 8-56 8-86 0-112-42-212-112-288l-204 352-12 22h320zM920 640h-414l158 270c122-46 216-146 256-270zM402 576l-4-4-156 270c74 60 168 96 270 96 32 0 62-4 92-10z"
        />
      </SvgIcon>
    );
  })
);

export const Camera = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Camera'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M420 96c68.709 118.625 136.494 238.172 206 356l156-270c-74-60-168-96-270-96-32 0-62 4-92 10zM104 384h414l-158-270c-122 46-216 146-256 270zM198 800c71.999-124.667 143.587-249.746 216-374h-320c-6 28-8 56-8 86 0 112 42 212 112 288zM930 598c6-28 8-56 8-86 0-112-42-212-112-288l-204 352-12 22h320zM920 640h-414l158 270c122-46 216-146 256-270zM402 576l-4-4-156 270c74 60 168 96 270 96 32 0 62-4 92-10z"
        />
      </SvgIcon>
    );
  })
);
