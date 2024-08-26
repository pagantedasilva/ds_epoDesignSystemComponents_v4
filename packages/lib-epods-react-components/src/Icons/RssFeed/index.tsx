import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'RssFeed'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 594c234 0 424-190 424-424h-122c0 166-136 302-302 302v122zM170 834c366 0 664-298 664-664h-120c0 300-244 544-544 544v120zM170 264c0 52 42 92 94 92s92-40 92-92-40-94-92-94-94 42-94 94z"
        />
      </SvgIcon>
    );
  })
);

export const RssFeed = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'RssFeed'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 594c234 0 424-190 424-424h-122c0 166-136 302-302 302v122zM170 834c366 0 664-298 664-664h-120c0 300-244 544-544 544v120zM170 264c0 52 42 92 94 92s92-40 92-92-40-94-92-94-94 42-94 94z"
        />
      </SvgIcon>
    );
  })
);
