import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MonochromePhotos'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 214v512h-342v-44c120 0 214-92 214-212s-94-214-214-214v76c-76 0-136 62-136 138s60 136 136 136v-274c76 0 136 62 136 138s-60 136-136 136v76c-120 0-214-92-214-212s94-214 214-214v-42h342zM854 810c46 0 84-38 84-84v-512c0-46-38-86-84-86h-684c-46 0-84 40-84 86v512c0 46 38 84 84 84h138l76 86h256l76-86h138z"
        />
      </SvgIcon>
    );
  })
);

export const MonochromePhotos = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MonochromePhotos'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 214v512h-342v-44c120 0 214-92 214-212s-94-214-214-214v76c-76 0-136 62-136 138s60 136 136 136v-274c76 0 136 62 136 138s-60 136-136 136v76c-120 0-214-92-214-212s94-214 214-214v-42h342zM854 810c46 0 84-38 84-84v-512c0-46-38-86-84-86h-684c-46 0-84 40-84 86v512c0 46 38 84 84 84h138l76 86h256l76-86h138z"
        />
      </SvgIcon>
    );
  })
);
