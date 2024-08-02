import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'YoutubeSearchedFor'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 426l212-212-62-64-214 214v32l-12 12c-48-42-112-66-180-66-52 0-100 14-142 38l64 62c24-10 50-16 78-16 106 0 192 86 192 192s-86 192-192 192-192-86-192-192h148l-176-170-164 170h106c0 150 124 278 278 278s278-124 278-278c0-70-26-132-68-180l12-12h34z"
        />
      </SvgIcon>
    );
  })
);

export const YoutubeSearchedFor = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'YoutubeSearchedFor'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 426l212-212-62-64-214 214v32l-12 12c-48-42-112-66-180-66-52 0-100 14-142 38l64 62c24-10 50-16 78-16 106 0 192 86 192 192s-86 192-192 192-192-86-192-192h148l-176-170-164 170h106c0 150 124 278 278 278s278-124 278-278c0-70-26-132-68-180l12-12h34z"
        />
      </SvgIcon>
    );
  })
);
