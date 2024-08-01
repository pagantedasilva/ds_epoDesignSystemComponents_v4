import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Directions'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M598 406l148 148-148 150v-106h-214c-24 0-42-20-42-44v-170h84v128h172v-106zM926 542c16-18 16-44 0-60l-384-384c-16-16-44-16-60 0l-384 384c-16 16-16 44 0 60l384 384c16 16 44 16 60 0z"
        />
      </SvgIcon>
    );
  })
);

export const Directions = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Directions'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M598 406l148 148-148 150v-106h-214c-24 0-42-20-42-44v-170h84v128h172v-106zM926 542c16-18 16-44 0-60l-384-384c-16-16-44-16-60 0l-384 384c-16 16-16 44 0 60l384 384c16 16 44 16 60 0z"
        />
      </SvgIcon>
    );
  })
);
