import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'VolumeOff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 854v-180l-90 90zM182 896l714-714-54-54-88 88c-46-36-98-64-156-78v88c36 10 68 28 96 50l-182 182v-288l-214 214h-170v256h202l-202 202zM810 512c0 136-88 250-212 286v88c172-38 298-192 298-374 0-64-16-126-44-178l-64 66c14 34 22 72 22 112zM704 512c0-10 0-18-2-26l-104 104v94c64-32 106-96 106-172z"
        />
      </SvgIcon>
    );
  })
);

export const VolumeOff = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'VolumeOff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 854v-180l-90 90zM182 896l714-714-54-54-88 88c-46-36-98-64-156-78v88c36 10 68 28 96 50l-182 182v-288l-214 214h-170v256h202l-202 202zM810 512c0 136-88 250-212 286v88c172-38 298-192 298-374 0-64-16-126-44-178l-64 66c14 34 22 72 22 112zM704 512c0-10 0-18-2-26l-104 104v94c64-32 106-96 106-172z"
        />
      </SvgIcon>
    );
  })
);
