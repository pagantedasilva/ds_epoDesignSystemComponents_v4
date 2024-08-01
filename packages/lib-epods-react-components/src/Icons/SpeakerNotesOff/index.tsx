import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SpeakerNotesOff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 938c46 0 84-38 84-84v-512c0-46-36-84-82-86l-298 298h210v86h-296l-42 42h338v86h-342v-82l-252 252h680zM256 554h86l-86 86v-86zM342 426v86h-86v-86h86zM54 950l884-884-54-54-244 244h-384l-170-170v724l-86 86z"
        />
      </SvgIcon>
    );
  })
);

export const SpeakerNotesOff = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SpeakerNotesOff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 938c46 0 84-38 84-84v-512c0-46-36-84-82-86l-298 298h210v86h-296l-42 42h338v86h-342v-82l-252 252h680zM256 554h86l-86 86v-86zM342 426v86h-86v-86h86zM54 950l884-884-54-54-244 244h-384l-170-170v724l-86 86z"
        />
      </SvgIcon>
    );
  })
);
