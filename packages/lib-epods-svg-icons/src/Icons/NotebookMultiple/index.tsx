import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const NotebookMultiple = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NotebookMultiple'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M386.133 640h-84.907v128h84.907v84.053h-84.907v42.667c0 47.36 37.973 84.907 84.907 84.907h255.147v-296.96l105.387 64 106.667-64v296.96h42.667c44.8 0 85.333-40.96 85.333-84.907v-596.053c0-43.947-40.533-85.333-85.333-85.333h-509.867c-44.8 0-84.907 40.533-84.907 85.333v42.667h84.907v85.333h-84.907v128h84.907v85.333zM42.667 256h85.333v128h-85.333v85.333h85.333v128h-85.333v85.333h85.333v128h85.333v-128h-85.333v-85.333h85.333v-128h-85.333v-85.333h85.333v-128h-85.333v-85.333h85.333v-42.667h682.667v-85.333h-682.667c-47.128 0-85.333 38.205-85.333 85.333v0 42.667h-85.333v85.333z" />
      </SvgIcon>
    );
  })
);
