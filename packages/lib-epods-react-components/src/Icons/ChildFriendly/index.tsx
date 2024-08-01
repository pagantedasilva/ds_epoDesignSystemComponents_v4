import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ChildFriendly'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 170c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM342 170c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM824 346c30-28 50-68 50-112 0-82-66-148-148-148-76 0-138 56-148 128h-90c-10-72-70-128-146-128-82 0-150 66-150 148 0 56 32 106 78 132-10 14-90 188-90 188h-94v86h148l40-86h622c0-78-28-150-72-208zM554 938c188 0 342-152 342-340h-342v340z"
        />
      </SvgIcon>
    );
  })
);

export const ChildFriendly = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ChildFriendly'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 170c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM342 170c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM824 346c30-28 50-68 50-112 0-82-66-148-148-148-76 0-138 56-148 128h-90c-10-72-70-128-146-128-82 0-150 66-150 148 0 56 32 106 78 132-10 14-90 188-90 188h-94v86h148l40-86h622c0-78-28-150-72-208zM554 938c188 0 342-152 342-340h-342v340z"
        />
      </SvgIcon>
    );
  })
);
