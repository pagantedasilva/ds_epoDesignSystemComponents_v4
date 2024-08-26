import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LabelOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 298l152 214-152 214h-468v-428h468zM752 774l186-262-186-262c-16-22-42-36-70-36h-468c-46 0-86 38-86 84v428c0 46 40 84 86 84h468c28 0 54-14 70-36z"
        />
      </SvgIcon>
    );
  })
);

export const LabelOutline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LabelOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 298l152 214-152 214h-468v-428h468zM752 774l186-262-186-262c-16-22-42-36-70-36h-468c-46 0-86 38-86 84v428c0 46 40 84 86 84h468c28 0 54-14 70-36z"
        />
      </SvgIcon>
    );
  })
);
