import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LeakRemove'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M656 530c70 42 152 68 240 68v-86c-64 0-124-16-178-44zM850 336l-68 68c34 14 74 22 114 22v-84c-16 0-32-2-46-6zM598 896c0-88-26-170-68-240l-62 62c28 54 44 114 44 178h86zM128 842l54 54 714-714-54-54-122 122c-24-34-38-76-38-122h-84c0 68 24 132 62 182l-62 60c-54-66-86-150-86-242h-86c0 116 42 222 112 304l-106 106c-82-70-188-112-304-112v86c92 0 178 32 244 86l-62 62c-50-38-114-62-182-62v84c46 0 88 14 122 38zM426 896c0-40-8-80-22-114l-68 68c4 14 6 30 6 46h84z"
        />
      </SvgIcon>
    );
  })
);

export const LeakRemove = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LeakRemove'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M656 530c70 42 152 68 240 68v-86c-64 0-124-16-178-44zM850 336l-68 68c34 14 74 22 114 22v-84c-16 0-32-2-46-6zM598 896c0-88-26-170-68-240l-62 62c28 54 44 114 44 178h86zM128 842l54 54 714-714-54-54-122 122c-24-34-38-76-38-122h-84c0 68 24 132 62 182l-62 60c-54-66-86-150-86-242h-86c0 116 42 222 112 304l-106 106c-82-70-188-112-304-112v86c92 0 178 32 244 86l-62 62c-50-38-114-62-182-62v84c46 0 88 14 122 38zM426 896c0-40-8-80-22-114l-68 68c4 14 6 30 6 46h84z"
        />
      </SvgIcon>
    );
  })
);
