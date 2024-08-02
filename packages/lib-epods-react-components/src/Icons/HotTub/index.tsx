import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'HotTub'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M626 774c44-42 62-100 54-158l-2-18h-82l6 24c6.113 34.638-6.812 70.812-32 96-44 44-64 102-56 160l2 18h82l-4-26c-6-34 4-68 28-94zM796 774c44-42 64-100 56-158l-4-18h-80l4 24c6 34-4 68-28 94l-4 2c-44 44-64 102-56 160l4 18h80l-4-26c-6-34 4-68 28-94zM810 170v256h-84v-256h84zM640 170v256h-86v-256h86zM470 170v256h-86v-256h86zM298 170v256h-84v-256h84zM476 512h462v-342c0-46-38-84-84-84h-684c-46 0-84 38-84 84v342h128v32c0 52 44 96 96 96 30.769 0 56.308-16.308 72-32l58-66c10-12 22-20 36-30zM214 768c0 48 36 86 84 86s86-38 86-86-38-86-86-86-84 38-84 86z"
        />
      </SvgIcon>
    );
  })
);

export const HotTub = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'HotTub'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M626 774c44-42 62-100 54-158l-2-18h-82l6 24c6.113 34.638-6.812 70.812-32 96-44 44-64 102-56 160l2 18h82l-4-26c-6-34 4-68 28-94zM796 774c44-42 64-100 56-158l-4-18h-80l4 24c6 34-4 68-28 94l-4 2c-44 44-64 102-56 160l4 18h80l-4-26c-6-34 4-68 28-94zM810 170v256h-84v-256h84zM640 170v256h-86v-256h86zM470 170v256h-86v-256h86zM298 170v256h-84v-256h84zM476 512h462v-342c0-46-38-84-84-84h-684c-46 0-84 38-84 84v342h128v32c0 52 44 96 96 96 30.769 0 56.308-16.308 72-32l58-66c10-12 22-20 36-30zM214 768c0 48 36 86 84 86s86-38 86-86-38-86-86-86-84 38-84 86z"
        />
      </SvgIcon>
    );
  })
);
