import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FindReplace'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M710 378l206-208-62-62-208 206c-50-36-110-58-176-58-82 0-158 34-212 88l-88-88v256h256l-108-108c38-38 94-62 152-62 104 0 188 72 208 170h86c-6-50-26-96-54-134zM470 768c-104 0-190-72-210-170h-86c20 144 146 256 296 256 82 0 156-34 210-88l88 88v-256h-256l108 108c-38 38-92 62-150 62z"
        />
      </SvgIcon>
    );
  })
);

export const FindReplace = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FindReplace'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M710 378l206-208-62-62-208 206c-50-36-110-58-176-58-82 0-158 34-212 88l-88-88v256h256l-108-108c38-38 94-62 152-62 104 0 188 72 208 170h86c-6-50-26-96-54-134zM470 768c-104 0-190-72-210-170h-86c20 144 146 256 296 256 82 0 156-34 210-88l88 88v-256h-256l108 108c-38 38-92 62-150 62z"
        />
      </SvgIcon>
    );
  })
);
