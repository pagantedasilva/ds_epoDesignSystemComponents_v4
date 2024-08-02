import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PageBreak'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M256 85.333c-23.467 0-43.555 8.354-60.267 25.067s-25.067 36.8-25.067 60.267v128h85.333v-128h512v128h85.333v-128c0-23.467-8.354-43.554-25.067-60.267s-36.8-25.067-60.267-25.067h-512zM170.667 554.667v298.667c0 23.467 8.355 43.555 25.067 60.267s36.8 25.067 60.267 25.067h341.333l256-256v-128h-85.333v85.333h-213.333v213.333h-298.667v-298.667h-85.333zM384 384v85.333h256v-85.333h-256zM725.333 384v85.333h256v-85.333h-256zM42.667 384v85.333h256v-85.333h-256z"
        />
      </SvgIcon>
    );
  })
);

export const PageBreak = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PageBreak'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M256 85.333c-23.467 0-43.555 8.354-60.267 25.067s-25.067 36.8-25.067 60.267v128h85.333v-128h512v128h85.333v-128c0-23.467-8.354-43.554-25.067-60.267s-36.8-25.067-60.267-25.067h-512zM170.667 554.667v298.667c0 23.467 8.355 43.555 25.067 60.267s36.8 25.067 60.267 25.067h341.333l256-256v-128h-85.333v85.333h-213.333v213.333h-298.667v-298.667h-85.333zM384 384v85.333h256v-85.333h-256zM725.333 384v85.333h256v-85.333h-256zM42.667 384v85.333h256v-85.333h-256z"
        />
      </SvgIcon>
    );
  })
);
