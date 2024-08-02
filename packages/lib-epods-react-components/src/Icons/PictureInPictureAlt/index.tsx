import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PictureInPictureAlt'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 212v600h-768v-600h768zM982 214c0-46-40-86-86-86h-768c-46 0-86 40-86 86v598c0 46 40 84 86 84h768c46 0 86-38 86-84v-598zM810 554v-256h-340v256h340z"
        />
      </SvgIcon>
    );
  })
);

export const PictureInPictureAlt = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PictureInPictureAlt'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 212v600h-768v-600h768zM982 214c0-46-40-86-86-86h-768c-46 0-86 40-86 86v598c0 46 40 84 86 84h768c46 0 86-38 86-84v-598zM810 554v-256h-340v256h340z"
        />
      </SvgIcon>
    );
  })
);
