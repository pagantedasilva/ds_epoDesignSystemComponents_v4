import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const BookAccountOutline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BookAccountOutline'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M768 938.667c47.128 0 85.333-38.205 85.333-85.333v0-682.667c0-47.128-38.205-85.333-85.333-85.333v0h-512c-47.128 0-85.333 38.205-85.333 85.333v0 682.667c0 47.128 38.205 85.333 85.333 85.333v0h512zM768 853.333h-213.333v-213.333l-106.667 98.133-106.667-98.133v213.333h-85.333v-682.667h512zM554.667 554.667c47.128 0 85.333-38.205 85.333-85.333s-38.205-85.333-85.333-85.333c-47.128 0-85.333 38.205-85.333 85.333v0c0 47.128 38.205 85.333 85.333 85.333v0zM725.333 213.333h-341.333v42.667c0 56.747 113.92 85.333 170.667 85.333s170.667-28.587 170.667-85.333v-42.667z" />
      </SvgIcon>
    );
  })
);
