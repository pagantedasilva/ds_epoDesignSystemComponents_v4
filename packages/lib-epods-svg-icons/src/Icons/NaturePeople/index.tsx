import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NaturePeople'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M192 554c-36 0-64 28-64 64s28 64 64 64 64-28 64-64-28-64-64-64zM946 632c0-154-116-278-264-296v-166h128v-84h-682v212h-42v172c0 24 18 42 42 42h128c24 0 42-18 42-42v-172h-42v-128h342v168c-142 24-250 146-250 294 0 166 134 300 300 300s298-134 298-300z"
        />
      </SvgIcon>
    );
  })
);

export const NaturePeople = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NaturePeople'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M192 554c-36 0-64 28-64 64s28 64 64 64 64-28 64-64-28-64-64-64zM946 632c0-154-116-278-264-296v-166h128v-84h-682v212h-42v172c0 24 18 42 42 42h128c24 0 42-18 42-42v-172h-42v-128h342v168c-142 24-250 146-250 294 0 166 134 300 300 300s298-134 298-300z"
        />
      </SvgIcon>
    );
  })
);
