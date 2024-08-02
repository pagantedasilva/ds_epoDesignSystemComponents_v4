import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SubdirectoryArrowRight'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 384l-256-256-60 60 154 154h-478v512h86v-428h392l-154 154 60 60z"
        />
      </SvgIcon>
    );
  })
);

export const SubdirectoryArrowRight = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SubdirectoryArrowRight'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 384l-256-256-60 60 154 154h-478v512h86v-428h392l-154 154 60 60z"
        />
      </SvgIcon>
    );
  })
);
