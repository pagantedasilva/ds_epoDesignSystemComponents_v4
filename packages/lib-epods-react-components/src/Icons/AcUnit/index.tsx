import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AcUnit'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M938 554v-84h-178l138-138-60-62-198 200h-86v-86l200-198-62-60-138 138v-178h-84v178l-138-138-62 60 200 198v86h-86l-198-200-60 62 138 138h-178v84h178l-138 138 60 62 198-200h86v86l-200 198 62 60 138-138v178h84v-178l138 138 62-60-200-198v-86h86l198 200 60-62-138-138h178z"
        />
      </SvgIcon>
    );
  })
);

export const AcUnit = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AcUnit'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M938 554v-84h-178l138-138-60-62-198 200h-86v-86l200-198-62-60-138 138v-178h-84v178l-138-138-62 60 200 198v86h-86l-198-200-60 62 138 138h-178v84h178l-138 138 60 62 198-200h86v86l-200 198 62 60 138-138v178h84v-178l138 138 62-60-200-198v-86h86l198 200 60-62-138-138h178z"
        />
      </SvgIcon>
    );
  })
);
