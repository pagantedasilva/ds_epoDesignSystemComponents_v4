import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SmokeFree'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 344l-126 126h126v-126zM618 652c-78 0-142 66-142 144s64 142 142 142v-64c-44 0-78-30-78-74s34-86 78-86h66c80 0 148-58 148-134v-68h-64v54c0 56-40 86-84 86h-66zM804 816c80-38 134-120 134-216v-88h-64v88c0 96-74 174-170 174v64c44 0 78 36 78 80h64c0-40-16-76-42-102zM768 470h64v-128h-64v128zM874 470h64v-128h-64v128zM86 768l52 54 726-726-54-54-298 300h-426v128h298z"
        />
      </SvgIcon>
    );
  })
);

export const SmokeFree = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SmokeFree'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 344l-126 126h126v-126zM618 652c-78 0-142 66-142 144s64 142 142 142v-64c-44 0-78-30-78-74s34-86 78-86h66c80 0 148-58 148-134v-68h-64v54c0 56-40 86-84 86h-66zM804 816c80-38 134-120 134-216v-88h-64v88c0 96-74 174-170 174v64c44 0 78 36 78 80h64c0-40-16-76-42-102zM768 470h64v-128h-64v128zM874 470h64v-128h-64v128zM86 768l52 54 726-726-54-54-298 300h-426v128h298z"
        />
      </SvgIcon>
    );
  })
);
