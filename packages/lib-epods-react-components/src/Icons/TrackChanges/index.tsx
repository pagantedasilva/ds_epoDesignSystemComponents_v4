import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'TrackChanges'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M814 814c78-78 124-184 124-302 0-236-190-426-426-426s-426 190-426 426 190 426 426 426h42v-352c26-14 44-42 44-74 0-46-40-86-86-86s-86 40-86 86c0 32 18 60 44 74v90c-74-20-128-84-128-164 0-94 76-170 170-170s170 76 170 170c0 46-20 88-50 120l60 60c46-46 76-110 76-180 0-142-114-256-256-256s-256 114-256 256c0 126 92 232 214 252v86c-168-20-300-164-300-338 0-188 154-342 342-342s342 154 342 342c0 94-38 180-100 242z"
        />
      </SvgIcon>
    );
  })
);

export const TrackChanges = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'TrackChanges'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M814 814c78-78 124-184 124-302 0-236-190-426-426-426s-426 190-426 426 190 426 426 426h42v-352c26-14 44-42 44-74 0-46-40-86-86-86s-86 40-86 86c0 32 18 60 44 74v90c-74-20-128-84-128-164 0-94 76-170 170-170s170 76 170 170c0 46-20 88-50 120l60 60c46-46 76-110 76-180 0-142-114-256-256-256s-256 114-256 256c0 126 92 232 214 252v86c-168-20-300-164-300-338 0-188 154-342 342-342s342 154 342 342c0 94-38 180-100 242z"
        />
      </SvgIcon>
    );
  })
);
