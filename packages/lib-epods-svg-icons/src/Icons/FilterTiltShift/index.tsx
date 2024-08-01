import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FilterTiltShift'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M242 182l60 60c48-36 106-60 168-68v-86c-86 8-164 42-228 94zM554 174c62 8 120 32 166 68l62-60c-64-52-142-86-228-94v86zM782 302c36 48 60 104 68 166h86c-8-86-42-162-94-226zM640 512c0-70-58-128-128-128s-128 58-128 128 58 128 128 128 128-58 128-128zM174 470c8-62 32-120 68-166l-60-62c-52 64-86 142-94 228h86zM242 722c-36-48-60-106-68-168h-86c8 86 42 164 94 228zM850 554c-8 62-32 120-68 168l60 60c52-64 86-142 94-228h-86zM782 842l-60-60c-48 36-106 60-168 68v86c86-8 164-42 228-94zM470 850c-62-8-120-32-168-68l-60 60c64 52 142 86 228 94v-86z"
        />
      </SvgIcon>
    );
  })
);

export const FilterTiltShift = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FilterTiltShift'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M242 182l60 60c48-36 106-60 168-68v-86c-86 8-164 42-228 94zM554 174c62 8 120 32 166 68l62-60c-64-52-142-86-228-94v86zM782 302c36 48 60 104 68 166h86c-8-86-42-162-94-226zM640 512c0-70-58-128-128-128s-128 58-128 128 58 128 128 128 128-58 128-128zM174 470c8-62 32-120 68-166l-60-62c-52 64-86 142-94 228h86zM242 722c-36-48-60-106-68-168h-86c8 86 42 164 94 228zM850 554c-8 62-32 120-68 168l60 60c52-64 86-142 94-228h-86zM782 842l-60-60c-48 36-106 60-168 68v86c86-8 164-42 228-94zM470 850c-62-8-120-32-168-68l-60 60c64 52 142 86 228 94v-86z"
        />
      </SvgIcon>
    );
  })
);
