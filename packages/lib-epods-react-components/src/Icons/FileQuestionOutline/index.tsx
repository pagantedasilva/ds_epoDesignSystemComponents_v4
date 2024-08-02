import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FileQuestionOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M597.333 938.667h-341.333c-47.36 0-85.333-38.4-85.333-85.333v-682.667c0-47.36 37.973-85.333 85.333-85.333h512c47.36 0 85.333 37.973 85.333 85.333v512l-256 256zM768 170.667h-512v682.667h298.667v-213.333h213.333v-469.333zM640 469.333c0-80.64-96-88.32-96-160.427h-64c0 104.107 96 96.427 96 160.427 0 34.987-28.587 64-64 64s-64-29.013-64-64h-64c0 70.4 57.173 128 128 128s128-57.6 128-128zM544 277.333v-64h-64v64h64z"
        />
      </SvgIcon>
    );
  })
);

export const FileQuestionOutline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FileQuestionOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M597.333 938.667h-341.333c-47.36 0-85.333-38.4-85.333-85.333v-682.667c0-47.36 37.973-85.333 85.333-85.333h512c47.36 0 85.333 37.973 85.333 85.333v512l-256 256zM768 170.667h-512v682.667h298.667v-213.333h213.333v-469.333zM640 469.333c0-80.64-96-88.32-96-160.427h-64c0 104.107 96 96.427 96 160.427 0 34.987-28.587 64-64 64s-64-29.013-64-64h-64c0 70.4 57.173 128 128 128s128-57.6 128-128zM544 277.333v-64h-64v64h64z"
        />
      </SvgIcon>
    );
  })
);
