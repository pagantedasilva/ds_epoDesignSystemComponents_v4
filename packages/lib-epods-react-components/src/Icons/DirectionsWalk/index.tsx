import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DirectionsWalk'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M418 644l-120-602h90l78 342 88-86v-256h86v320l-90 86 26 128c56-64 140-106 234-106v84c-82 0-148 44-182 104l-44 68c-18 26-42 42-72 42-12 0-22-4-34-4l-222-94v-200h86v144l76 30zM576 790c-46 0-86 38-86 84s40 86 86 86 86-40 86-86-40-84-86-84z"
        />
      </SvgIcon>
    );
  })
);

export const DirectionsWalk = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DirectionsWalk'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M418 644l-120-602h90l78 342 88-86v-256h86v320l-90 86 26 128c56-64 140-106 234-106v84c-82 0-148 44-182 104l-44 68c-18 26-42 42-72 42-12 0-22-4-34-4l-222-94v-200h86v144l76 30zM576 790c-46 0-86 38-86 84s40 86 86 86 86-40 86-86-40-84-86-84z"
        />
      </SvgIcon>
    );
  })
);
