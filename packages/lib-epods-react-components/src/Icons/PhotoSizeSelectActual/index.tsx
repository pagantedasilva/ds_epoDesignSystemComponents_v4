import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PhotoSizeSelectActual'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M214 298h596l-192 256-148-192-108 128zM896 896c42 0 86-44 86-86v-596c0-42-44-86-86-86h-768c-46 0-86 40-86 86v596c0 42 44 86 86 86h768z"
        />
      </SvgIcon>
    );
  })
);

export const PhotoSizeSelectActual = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PhotoSizeSelectActual'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M214 298h596l-192 256-148-192-108 128zM896 896c42 0 86-44 86-86v-596c0-42-44-86-86-86h-768c-46 0-86 40-86 86v596c0 42 44 86 86 86h768z"
        />
      </SvgIcon>
    );
  })
);
