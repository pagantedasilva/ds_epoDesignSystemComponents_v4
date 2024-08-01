import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NotesEditOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M853.333 938.667h-682.667c-46.933 0-84.933-38.4-84.933-85.333l-0.4-768 170.667 170.667h597.333c46.933 0 85.333 38.4 85.333 85.333v512c0 46.933-38.4 85.333-85.333 85.333zM853.333 341.333h-632.8l-49.867-49.867v561.867h682.667v-512zM448 426.667h320v85.333h-234.667l-85.333-85.333zM612.667 677.067c8.533 8.533 8.533 21.733 0 30.267l-75.467 75.467c-8.533 8.533-21.733 8.533-30.267 0l-250.933-250.8v-105.333h105.333l251.333 250.4z"
        />
      </SvgIcon>
    );
  })
);

export const NotesEditOutline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NotesEditOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M853.333 938.667h-682.667c-46.933 0-84.933-38.4-84.933-85.333l-0.4-768 170.667 170.667h597.333c46.933 0 85.333 38.4 85.333 85.333v512c0 46.933-38.4 85.333-85.333 85.333zM853.333 341.333h-632.8l-49.867-49.867v561.867h682.667v-512zM448 426.667h320v85.333h-234.667l-85.333-85.333zM612.667 677.067c8.533 8.533 8.533 21.733 0 30.267l-75.467 75.467c-8.533 8.533-21.733 8.533-30.267 0l-250.933-250.8v-105.333h105.333l251.333 250.4z"
        />
      </SvgIcon>
    );
  })
);
