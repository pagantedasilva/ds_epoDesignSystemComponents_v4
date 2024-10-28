import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Dock'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 384v426h-340v-426h340zM682 980c46 0 86-38 86-84v-598c0-46-40-84-86-84h-340c-46 0-86 38-86 84v598c0 46 40 86 86 86zM342 42v86h340v-86h-340z"
        />
      </SvgIcon>
    );
  })
);

export const Dock = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Dock'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 384v426h-340v-426h340zM682 980c46 0 86-38 86-84v-598c0-46-40-84-86-84h-340c-46 0-86 38-86 84v598c0 46 40 86 86 86zM342 42v86h340v-86h-340z"
        />
      </SvgIcon>
    );
  })
);
