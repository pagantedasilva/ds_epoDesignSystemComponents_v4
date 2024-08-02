import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'EuroSymbol'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 234c70 0 132 26 180 68l76-76c-68-62-158-98-256-98-168 0-310 108-362 256h-150v86h130c-2 14-2 28-2 42s0 28 2 42h-130v86h150c52 148 194 256 362 256 98 0 188-36 256-98l-76-76c-48 42-112 68-180 68-106 0-200-62-246-150h246v-86h-274c-2-14-4-28-4-42s2-28 4-42h274v-86h-246c46-88 138-150 246-150z"
        />
      </SvgIcon>
    );
  })
);

export const EuroSymbol = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'EuroSymbol'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 234c70 0 132 26 180 68l76-76c-68-62-158-98-256-98-168 0-310 108-362 256h-150v86h130c-2 14-2 28-2 42s0 28 2 42h-130v86h150c52 148 194 256 362 256 98 0 188-36 256-98l-76-76c-48 42-112 68-180 68-106 0-200-62-246-150h246v-86h-274c-2-14-4-28-4-42s2-28 4-42h274v-86h-246c46-88 138-150 246-150z"
        />
      </SvgIcon>
    );
  })
);
