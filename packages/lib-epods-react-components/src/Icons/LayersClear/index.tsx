import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LayersClear'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M140 982l798-800-54-54-160 162-212-164-384 298 70 54 314-246 150 118-60 60-90-68c-128.024 99.309-255.626 199.040-384 298l138 108-180 180zM896 640c-57.761-44.239-114.863-89.137-172-134l-336 336 124 96zM846 384l-62 62 50 38 62-60z"
        />
      </SvgIcon>
    );
  })
);

export const LayersClear = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LayersClear'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M140 982l798-800-54-54-160 162-212-164-384 298 70 54 314-246 150 118-60 60-90-68c-128.024 99.309-255.626 199.040-384 298l138 108-180 180zM896 640c-57.761-44.239-114.863-89.137-172-134l-336 336 124 96zM846 384l-62 62 50 38 62-60z"
        />
      </SvgIcon>
    );
  })
);
