import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PhotoLibrary'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M86 768h84v-598h598v-84h-598c-46 0-84 38-84 84v598zM470 512l-128-170h512l-172 212-126-158zM938 342c0-46-38-86-84-86h-512c-46 0-86 40-86 86v512c0 46 40 84 86 84h512c46 0 84-38 84-84v-512z"
        />
      </SvgIcon>
    );
  })
);

export const PhotoLibrary = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PhotoLibrary'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M86 768h84v-598h598v-84h-598c-46 0-84 38-84 84v598zM470 512l-128-170h512l-172 212-126-158zM938 342c0-46-38-86-84-86h-512c-46 0-86 40-86 86v512c0 46 40 84 86 84h512c46 0 84-38 84-84v-512z"
        />
      </SvgIcon>
    );
  })
);
