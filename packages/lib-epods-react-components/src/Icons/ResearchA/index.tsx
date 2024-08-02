import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ResearchA'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554.667 540.587l213.333-284.587h-512l213.333 284.587v227.413h85.333zM680.96 853.333h-337.92c-17.92 0-27.733-20.48-16.64-34.56l57.6-72.107v-177.92l-247.467-329.813c-20.907-28.16-0.853-68.267 34.133-68.267h682.667c34.987 0 55.040 40.107 34.133 68.267l-247.467 329.813v177.92l57.6 72.107c11.093 14.080 1.28 34.56-16.64 34.56v0z"
        />
      </SvgIcon>
    );
  })
);

export const ResearchA = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ResearchA'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554.667 540.587l213.333-284.587h-512l213.333 284.587v227.413h85.333zM680.96 853.333h-337.92c-17.92 0-27.733-20.48-16.64-34.56l57.6-72.107v-177.92l-247.467-329.813c-20.907-28.16-0.853-68.267 34.133-68.267h682.667c34.987 0 55.040 40.107 34.133 68.267l-247.467 329.813v177.92l57.6 72.107c11.093 14.080 1.28 34.56-16.64 34.56v0z"
        />
      </SvgIcon>
    );
  })
);
