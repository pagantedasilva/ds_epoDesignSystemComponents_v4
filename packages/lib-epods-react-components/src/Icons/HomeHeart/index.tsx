import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'HomeHeart'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M85.333 512l426.667 384 426.667-384h-128v-341.333h-597.333v341.333h-128zM512 256l30.72 28.16c110.080 99.84 182.613 165.547 182.613 246.187 0 65.707-51.627 117.333-117.333 117.333-37.12 0-72.533-17.493-96-44.8-23.467 27.307-58.88 44.8-96 44.8-65.707 0-117.333-51.627-117.333-117.333 0-80.64 72.533-146.347 182.613-246.187l30.72-28.16z"
        />
      </SvgIcon>
    );
  })
);

export const HomeHeart = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'HomeHeart'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M85.333 512l426.667 384 426.667-384h-128v-341.333h-597.333v341.333h-128zM512 256l30.72 28.16c110.080 99.84 182.613 165.547 182.613 246.187 0 65.707-51.627 117.333-117.333 117.333-37.12 0-72.533-17.493-96-44.8-23.467 27.307-58.88 44.8-96 44.8-65.707 0-117.333-51.627-117.333-117.333 0-80.64 72.533-146.347 182.613-246.187l30.72-28.16z"
        />
      </SvgIcon>
    );
  })
);
