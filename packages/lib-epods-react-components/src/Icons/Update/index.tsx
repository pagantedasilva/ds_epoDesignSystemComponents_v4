import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Update'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M534 682v-180l148-90-30-52-182 110v212h64zM896 592h-290l118 120c-116 116-306 120-422 4s-116-300 0-416 306-116 422 0c58 58 86 124 86 208h86c0-84-36-194-112-268-150-148-394-148-544 0s-150 388 0 536 390 148 540 0l116 120v-304z"
        />
      </SvgIcon>
    );
  })
);

export const Update = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Update'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M534 682v-180l148-90-30-52-182 110v212h64zM896 592h-290l118 120c-116 116-306 120-422 4s-116-300 0-416 306-116 422 0c58 58 86 124 86 208h86c0-84-36-194-112-268-150-148-394-148-544 0s-150 388 0 536 390 148 540 0l116 120v-304z"
        />
      </SvgIcon>
    );
  })
);
