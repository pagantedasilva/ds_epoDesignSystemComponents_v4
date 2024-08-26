import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NotesEdit'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170.668 938.668h682.668c22.668 0 44.4-8.932 60.4-24.932s24.932-37.732 24.932-60.4v-512c0-22.668-8.932-44.4-24.932-60.4s-37.732-24.932-60.4-24.932h-597.332l-170.668-170.668v768c0 47.332 38.4 85.332 85.332 85.332zM612.668 677.068c8.532 8.532 8.532 21.732 0 30.268l-75.468 75.468c-8.532 8.532-21.732 8.532-30.268 0l-250.932-250.8v-105.332h105.332l251.332 250.4zM448 426.668h320v85.332h-234.668l-85.332-85.332z"
        />
      </SvgIcon>
    );
  })
);

export const NotesEdit = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NotesEdit'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170.668 938.668h682.668c22.668 0 44.4-8.932 60.4-24.932s24.932-37.732 24.932-60.4v-512c0-22.668-8.932-44.4-24.932-60.4s-37.732-24.932-60.4-24.932h-597.332l-170.668-170.668v768c0 47.332 38.4 85.332 85.332 85.332zM612.668 677.068c8.532 8.532 8.532 21.732 0 30.268l-75.468 75.468c-8.532 8.532-21.732 8.532-30.268 0l-250.932-250.8v-105.332h105.332l251.332 250.4zM448 426.668h320v85.332h-234.668l-85.332-85.332z"
        />
      </SvgIcon>
    );
  })
);
