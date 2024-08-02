import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Sitemap'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M384 938.667v-256h85.333v-128h-256c-47.36 0-85.333-37.973-85.333-85.333v-128h-85.333v-256h256v256h-85.333v128h256v-128h-85.333v-256h256v256h-85.333v128h256v-128h-85.333v-256h256v256h-85.333v128c0 47.36-37.973 85.333-85.333 85.333h-256v128h85.333v256h-256z"
        />
      </SvgIcon>
    );
  })
);

export const Sitemap = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Sitemap'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M384 938.667v-256h85.333v-128h-256c-47.36 0-85.333-37.973-85.333-85.333v-128h-85.333v-256h256v256h-85.333v128h256v-128h-85.333v-256h256v256h-85.333v128h256v-128h-85.333v-256h256v256h-85.333v128c0 47.36-37.973 85.333-85.333 85.333h-256v128h85.333v256h-256z"
        />
      </SvgIcon>
    );
  })
);
