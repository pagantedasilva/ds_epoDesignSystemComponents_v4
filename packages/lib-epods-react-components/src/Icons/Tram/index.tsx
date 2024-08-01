import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Tram'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 426v214h-428v-214h428zM512 234c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM810 302c0-72-38-132-110-132h4l64-64v-20h-86l-84 84h-162l-84-84h-96v20l68 68c-60 14-110 66-110 128v360c0 118 120 144 254 148l34 64h-204v64h428v-64h-140l-32-64c146-4 256-28 256-148v-360z"
        />
      </SvgIcon>
    );
  })
);

export const Tram = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Tram'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 426v214h-428v-214h428zM512 234c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM810 302c0-72-38-132-110-132h4l64-64v-20h-86l-84 84h-162l-84-84h-96v20l68 68c-60 14-110 66-110 128v360c0 118 120 144 254 148l34 64h-204v64h428v-64h-140l-32-64c146-4 256-28 256-148v-360z"
        />
      </SvgIcon>
    );
  })
);
