import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Router'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 256v86h-86v-86h86zM490 256v86h-84v-86h84zM342 256v86h-86v-86h86zM810 470c46 0 86-40 86-86v-170c0-46-40-86-86-86h-596c-46 0-86 40-86 86v170c0 46 40 86 86 86h426v170h86v-170h84zM824 738l-34-34c-30 30-70 42-108 42s-76-12-106-42l-34 34c38 38 88 60 140 60s104-22 142-60zM862 772c-52 46-116 72-180 72s-126-26-178-72l-34 34c60 60 136 90 212 90s154-30 214-90z"
        />
      </SvgIcon>
    );
  })
);

export const Router = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Router'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 256v86h-86v-86h86zM490 256v86h-84v-86h84zM342 256v86h-86v-86h86zM810 470c46 0 86-40 86-86v-170c0-46-40-86-86-86h-596c-46 0-86 40-86 86v170c0 46 40 86 86 86h426v170h86v-170h84zM824 738l-34-34c-30 30-70 42-108 42s-76-12-106-42l-34 34c38 38 88 60 140 60s104-22 142-60zM862 772c-52 46-116 72-180 72s-126-26-178-72l-34 34c60 60 136 90 212 90s154-30 214-90z"
        />
      </SvgIcon>
    );
  })
);
