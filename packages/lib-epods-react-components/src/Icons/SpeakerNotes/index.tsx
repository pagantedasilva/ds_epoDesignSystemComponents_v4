import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SpeakerNotes'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 682v86h-342v-86h342zM768 554v86h-342v-86h342zM640 426v86h-214v-86h214zM342 682v86h-86v-86h86zM342 554v86h-86v-86h86zM342 426v86h-86v-86h86zM854 938c46 0 84-38 84-84v-512c0-46-38-86-84-86h-598l-170-170v768c0 46 38 84 84 84h684z"
        />
      </SvgIcon>
    );
  })
);

export const SpeakerNotes = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SpeakerNotes'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 682v86h-342v-86h342zM768 554v86h-342v-86h342zM640 426v86h-214v-86h214zM342 682v86h-86v-86h86zM342 554v86h-86v-86h86zM342 426v86h-86v-86h86zM854 938c46 0 84-38 84-84v-512c0-46-38-86-84-86h-598l-170-170v768c0 46 38 84 84 84h684z"
        />
      </SvgIcon>
    );
  })
);
