import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CommentTextOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M384 85.333c-23.564 0-42.667 19.103-42.667 42.667v0 128h-170.667c-47.128 0-85.333 38.205-85.333 85.333v0 512c0 47.36 38.4 85.333 85.333 85.333h682.667c47.128 0 85.333-38.205 85.333-85.333v0-512c0-47.128-38.205-85.333-85.333-85.333v0h-260.267l-157.867-158.293c-8.533-8.107-19.2-12.373-29.867-12.373v0h-21.333zM426.667 341.333v-131.413l131.413 131.413h295.253v512h-682.667v-512h256zM256 725.333h512v-85.333h-512v85.333zM256 554.667h384v-85.333h-384v85.333z"
        />
      </SvgIcon>
    );
  })
);

export const CommentTextOutline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CommentTextOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M384 85.333c-23.564 0-42.667 19.103-42.667 42.667v0 128h-170.667c-47.128 0-85.333 38.205-85.333 85.333v0 512c0 47.36 38.4 85.333 85.333 85.333h682.667c47.128 0 85.333-38.205 85.333-85.333v0-512c0-47.128-38.205-85.333-85.333-85.333v0h-260.267l-157.867-158.293c-8.533-8.107-19.2-12.373-29.867-12.373v0h-21.333zM426.667 341.333v-131.413l131.413 131.413h295.253v512h-682.667v-512h256zM256 725.333h512v-85.333h-512v85.333zM256 554.667h384v-85.333h-384v85.333z"
        />
      </SvgIcon>
    );
  })
);
