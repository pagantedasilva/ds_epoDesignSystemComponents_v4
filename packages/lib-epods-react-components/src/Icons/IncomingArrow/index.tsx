import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'IncomingArrow'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M678.399 810.674v-85.338h89.6v-426.671h-89.6v-85.338h174.938v597.34h-174.938zM170.663 554.252h336.378l-116.523 111.953 61.561 59.145 222.053-213.336-222.053-213.335-61.561 59.145 116.523 111.945h-336.378v84.484z"
        />
      </SvgIcon>
    );
  })
);

export const IncomingArrow = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'IncomingArrow'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M678.399 810.674v-85.338h89.6v-426.671h-89.6v-85.338h174.938v597.34h-174.938zM170.663 554.252h336.378l-116.523 111.953 61.561 59.145 222.053-213.336-222.053-213.335-61.561 59.145 116.523 111.945h-336.378v84.484z"
        />
      </SvgIcon>
    );
  })
);
