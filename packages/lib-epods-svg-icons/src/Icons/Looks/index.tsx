import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Looks'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 768c258 0 470-212 470-470h-86c0 212-172 384-384 384s-384-172-384-384h-86c0 258 212 470 470 470zM512 598c164 0 298-136 298-300h-84c0 118-96 214-214 214s-214-96-214-214h-84c0 164 134 300 298 300z"
        />
      </SvgIcon>
    );
  })
);

export const Looks = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Looks'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 768c258 0 470-212 470-470h-86c0 212-172 384-384 384s-384-172-384-384h-86c0 258 212 470 470 470zM512 598c164 0 298-136 298-300h-84c0 118-96 214-214 214s-214-96-214-214h-84c0 164 134 300 298 300z"
        />
      </SvgIcon>
    );
  })
);
