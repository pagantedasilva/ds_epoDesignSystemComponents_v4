import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NewspaperVariant'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M853.333 896h-682.667c-47.36 0-85.333-37.973-85.333-85.333v-597.333c0-47.36 37.973-85.333 85.333-85.333h682.667c47.36 0 85.333 37.973 85.333 85.333v597.333c0 47.36-37.973 85.333-85.333 85.333zM213.333 725.333h213.333v-256h-213.333v256zM810.667 298.667h-597.333v85.333h597.333v-85.333zM810.667 469.333h-298.667v85.333h298.667v-85.333zM810.667 640h-298.667v85.333h298.667v-85.333z"
        />
      </SvgIcon>
    );
  })
);

export const NewspaperVariant = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NewspaperVariant'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M853.333 896h-682.667c-47.36 0-85.333-37.973-85.333-85.333v-597.333c0-47.36 37.973-85.333 85.333-85.333h682.667c47.36 0 85.333 37.973 85.333 85.333v597.333c0 47.36-37.973 85.333-85.333 85.333zM213.333 725.333h213.333v-256h-213.333v256zM810.667 298.667h-597.333v85.333h597.333v-85.333zM810.667 469.333h-298.667v85.333h298.667v-85.333zM810.667 640h-298.667v85.333h298.667v-85.333z"
        />
      </SvgIcon>
    );
  })
);
