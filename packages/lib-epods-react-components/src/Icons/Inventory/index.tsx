import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Inventory'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M853.333 938.667h-682.667c-42.667 0-85.333-38.4-85.333-85.333v-128.427c0-30.72 18.347-57.173 42.667-72.107v-482.133c0-46.933 46.933-85.333 85.333-85.333h597.333c38.4 0 85.333 38.4 85.333 85.333v482.133c24.32 14.933 42.667 41.387 42.667 72.107v128.427c0 46.933-42.667 85.333-85.333 85.333zM810.667 170.667h-597.333v469.333h597.333v-469.333zM853.333 725.333h-682.667v128h682.667v-128zM384 512h256v-85.333h-256v85.333z"
        />
      </SvgIcon>
    );
  })
);

export const Inventory = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Inventory'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M853.333 938.667h-682.667c-42.667 0-85.333-38.4-85.333-85.333v-128.427c0-30.72 18.347-57.173 42.667-72.107v-482.133c0-46.933 46.933-85.333 85.333-85.333h597.333c38.4 0 85.333 38.4 85.333 85.333v482.133c24.32 14.933 42.667 41.387 42.667 72.107v128.427c0 46.933-42.667 85.333-85.333 85.333zM810.667 170.667h-597.333v469.333h597.333v-469.333zM853.333 725.333h-682.667v128h682.667v-128zM384 512h256v-85.333h-256v85.333z"
        />
      </SvgIcon>
    );
  })
);
