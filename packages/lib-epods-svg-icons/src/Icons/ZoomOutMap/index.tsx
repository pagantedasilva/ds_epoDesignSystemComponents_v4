import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ZoomOutMap'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 384v-256h-256l98 98-124 122 62 62 122-124zM384 128h-256v256l98-98 122 124 62-62-124-122zM128 640v256h256l-98-98 124-122-62-62-122 124zM640 896h256v-256l-98 98-122-124-62 62 124 122z"
        />
      </SvgIcon>
    );
  })
);

export const ZoomOutMap = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ZoomOutMap'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 384v-256h-256l98 98-124 122 62 62 122-124zM384 128h-256v256l98-98 122 124 62-62-124-122zM128 640v256h256l-98-98 124-122-62-62-122 124zM640 896h256v-256l-98 98-122-124-62 62 124 122z"
        />
      </SvgIcon>
    );
  })
);
