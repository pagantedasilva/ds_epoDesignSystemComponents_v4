import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Gif'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 576h-128v-42h86v-64h-86v-86h-64v256h192v-64zM384 640c26 0 42-20 42-42v-22h-148v-128h84v64h64v-86c0-22-16-42-42-42h-128c-26 0-42 20-42 42v172c0 22 16 42 42 42h128zM490 640h64v-256h-64v256z"
        />
      </SvgIcon>
    );
  })
);

export const Gif = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Gif'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 576h-128v-42h86v-64h-86v-86h-64v256h192v-64zM384 640c26 0 42-20 42-42v-22h-148v-128h84v64h64v-86c0-22-16-42-42-42h-128c-26 0-42 20-42 42v172c0 22 16 42 42 42h128zM490 640h64v-256h-64v256z"
        />
      </SvgIcon>
    );
  })
);
