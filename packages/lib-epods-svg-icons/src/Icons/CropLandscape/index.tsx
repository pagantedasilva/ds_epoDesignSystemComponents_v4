import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CropLandscape'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 298v428h-596v-428h596zM810 810c46 0 86-38 86-84v-428c0-46-40-84-86-84h-596c-46 0-86 38-86 84v428c0 46 40 84 86 84h596z"
        />
      </SvgIcon>
    );
  })
);

export const CropLandscape = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CropLandscape'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 298v428h-596v-428h596zM810 810c46 0 86-38 86-84v-428c0-46-40-84-86-84h-596c-46 0-86 38-86 84v428c0 46 40 84 86 84h596z"
        />
      </SvgIcon>
    );
  })
);
