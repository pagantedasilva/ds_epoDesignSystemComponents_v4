import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Style'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M250 182v270l148-356h-62c-46 0-86 40-86 86zM336 650c24 0 42 20 42 44s-18 42-42 42-42-18-42-42 18-44 42-44zM940 344c18-44-2-94-46-112l-314-130c-10-4-22-6-34-6-34 0-64 20-78 52l-212 512c-4 12-6 22-6 34 0 32 20 62 52 76l316 130c12 4 22 6 34 6 32 0 62-20 76-52zM108 186c-44 18-64 66-46 110l104 250v-384z"
        />
      </SvgIcon>
    );
  })
);

export const Style = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Style'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M250 182v270l148-356h-62c-46 0-86 40-86 86zM336 650c24 0 42 20 42 44s-18 42-42 42-42-18-42-42 18-44 42-44zM940 344c18-44-2-94-46-112l-314-130c-10-4-22-6-34-6-34 0-64 20-78 52l-212 512c-4 12-6 22-6 34 0 32 20 62 52 76l316 130c12 4 22 6 34 6 32 0 62-20 76-52zM108 186c-44 18-64 66-46 110l104 250v-384z"
        />
      </SvgIcon>
    );
  })
);
