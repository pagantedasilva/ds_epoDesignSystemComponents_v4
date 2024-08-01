import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MoveToInbox'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 598l-170-172-170 172h84v128h172v-128h84zM810 384v426h-598v-426h172c0-70 58-128 128-128s128 58 128 128h170zM810 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-598c-48 0-84 40-84 86v596c0 46 36 86 84 86h598z"
        />
      </SvgIcon>
    );
  })
);

export const MoveToInbox = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MoveToInbox'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 598l-170-172-170 172h84v128h172v-128h84zM810 384v426h-598v-426h172c0-70 58-128 128-128s128 58 128 128h170zM810 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-598c-48 0-84 40-84 86v596c0 46 36 86 84 86h598z"
        />
      </SvgIcon>
    );
  })
);
