import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FontFamily'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M725.333 682.667h128v-512h42.667v-42.667h-170.667v42.667h42.667v128h-170.667l-64-128h64v-42.667h-170.667v42.667h42.667l256 512zM768 640l-149.333-298.667h149.333v298.667zM213.333 896h213.333c47.36 0 85.333-37.973 85.333-85.333v-469.333h-128v213.333h-128v-213.333h-128v469.333c0 47.36 37.973 85.333 85.333 85.333zM256 810.667v-170.667h128v170.667h-128z"
        />
      </SvgIcon>
    );
  })
);

export const FontFamily = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FontFamily'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M725.333 682.667h128v-512h42.667v-42.667h-170.667v42.667h42.667v128h-170.667l-64-128h64v-42.667h-170.667v42.667h42.667l256 512zM768 640l-149.333-298.667h149.333v298.667zM213.333 896h213.333c47.36 0 85.333-37.973 85.333-85.333v-469.333h-128v213.333h-128v-213.333h-128v469.333c0 47.36 37.973 85.333 85.333 85.333zM256 810.667v-170.667h128v170.667h-128z"
        />
      </SvgIcon>
    );
  })
);
