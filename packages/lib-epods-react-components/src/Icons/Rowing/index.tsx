import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Rowing'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 128l-128-128-128 128v64l-302 302c-14-2-28-2-40-2v92c70-2 154 36 200 86l60 66c15.214 15.214 40.308 32 70 32h2c52 0 96-44 96-96v-246c0-36-16-68-40-92l-152 152v98c-26-22-62-44-98-60l268-268h64zM640 982c46 0 86-40 86-86s-40-86-86-86-86 40-86 86 40 86 86 86zM362 406l108-108h-86l-150-148-64 64z"
        />
      </SvgIcon>
    );
  })
);

export const Rowing = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Rowing'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 128l-128-128-128 128v64l-302 302c-14-2-28-2-40-2v92c70-2 154 36 200 86l60 66c15.214 15.214 40.308 32 70 32h2c52 0 96-44 96-96v-246c0-36-16-68-40-92l-152 152v98c-26-22-62-44-98-60l268-268h64zM640 982c46 0 86-40 86-86s-40-86-86-86-86 40-86 86 40 86 86 86zM362 406l108-108h-86l-150-148-64 64z"
        />
      </SvgIcon>
    );
  })
);
