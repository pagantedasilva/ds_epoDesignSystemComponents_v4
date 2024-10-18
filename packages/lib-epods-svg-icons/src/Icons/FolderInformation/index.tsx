import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const FolderInformation = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FolderInformation'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M896 550.4v132.267c0 46.933-38.4 85.333-85.333 85.333h-341.333l-85.333 85.333h-256c-46.933 0-85.333-38.4-85.333-85.333v-512c0-46.933 38.4-85.333 85.333-85.333h311.467c55.467-81.067 149.333-128 243.2-128 166.4 0 298.667 132.267 298.667 298.667 0 76.8-29.867 153.6-85.333 209.067zM682.667 128c-119.467 0-213.333 93.867-213.333 213.333s93.867 213.333 213.333 213.333 213.333-93.867 213.333-213.333-93.867-213.333-213.333-213.333zM725.333 170.667h-85.333v213.333h85.333v-213.333zM725.333 426.667h-85.333v85.333h85.333v-85.333z" />
      </SvgIcon>
    );
  })
);
