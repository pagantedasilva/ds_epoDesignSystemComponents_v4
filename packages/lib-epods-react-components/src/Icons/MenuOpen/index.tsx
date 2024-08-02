import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MenuOpen'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 666.026l60.161 59.307 213.761-213.331-213.761-213.332-60.161 59.307 151.893 154.026-151.893 154.026zM896 256h-554.667v85.333h554.667v-85.333zM896 554.666v-85.333h-426.665v85.333h426.665zM896 767.999v-85.333h-554.667v85.333h554.667z"
        />
      </SvgIcon>
    );
  })
);

export const MenuOpen = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MenuOpen'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M128 666.026l60.161 59.307 213.761-213.331-213.761-213.332-60.161 59.307 151.893 154.026-151.893 154.026zM896 256h-554.667v85.333h554.667v-85.333zM896 554.666v-85.333h-426.665v85.333h426.665zM896 767.999v-85.333h-554.667v85.333h554.667z"
        />
      </SvgIcon>
    );
  })
);
