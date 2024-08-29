import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'TouchApp'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M804 346c22-10 38-32 38-58v-8l-32-226c-4-32-30-54-62-54h-290c-18 0-32 6-44 18l-212 212 34 34c8 8 20 14 34 14 4 0 6-2 10-2l146-30v458c0 36 28 64 64 64s64-28 64-64v-256h34c8 0 14-2 22-4zM384 544c-52 34-86 94-86 160 0 106 86 192 192 192s192-86 192-192c0-66-32-126-84-160v160c0 58-50 106-108 106s-106-48-106-106v-160z"
        />
      </SvgIcon>
    );
  })
);

export const TouchApp = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'TouchApp'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M804 346c22-10 38-32 38-58v-8l-32-226c-4-32-30-54-62-54h-290c-18 0-32 6-44 18l-212 212 34 34c8 8 20 14 34 14 4 0 6-2 10-2l146-30v458c0 36 28 64 64 64s64-28 64-64v-256h34c8 0 14-2 22-4zM384 544c-52 34-86 94-86 160 0 106 86 192 192 192s192-86 192-192c0-66-32-126-84-160v160c0 58-50 106-108 106s-106-48-106-106v-160z"
        />
      </SvgIcon>
    );
  })
);
