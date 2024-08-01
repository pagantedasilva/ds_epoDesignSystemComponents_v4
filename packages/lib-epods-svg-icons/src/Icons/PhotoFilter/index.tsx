import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PhotoFilter'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M566 566l116-54-116-54-54-116-54 116-116 54 116 54 54 116zM726 598l-40 88-88 40 88 40 40 88 40-88 88-40-88-40zM812 598h84v-384c0-46-38-86-84-86h-598c-46 0-86 40-86 86v596c0 46 40 86 86 86h384v-86h-384v-596h598v384z"
        />
      </SvgIcon>
    );
  })
);

export const PhotoFilter = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PhotoFilter'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M566 566l116-54-116-54-54-116-54 116-116 54 116 54 54 116zM726 598l-40 88-88 40 88 40 40 88 40-88 88-40-88-40zM812 598h84v-384c0-46-38-86-84-86h-598c-46 0-86 40-86 86v596c0 46 40 86 86 86h384v-86h-384v-596h598v384z"
        />
      </SvgIcon>
    );
  })
);
