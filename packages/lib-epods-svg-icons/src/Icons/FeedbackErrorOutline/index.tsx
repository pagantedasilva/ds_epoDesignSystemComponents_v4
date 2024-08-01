import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FeedbackErrorOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M671.147 896h-318.293l-224.853-224.853v-318.293l224.853-224.853h318.293l224.853 224.853v318.293l-224.853 224.853zM810.667 388.267l-174.933-174.933h-247.467l-174.933 174.933v247.467l174.933 174.933h247.467l174.933-174.933v-247.467zM632.747 692.907l-120.747-120.747-120.747 120.747-60.16-60.16 120.747-120.747-120.747-120.747 60.16-60.16 120.747 120.747 120.747-120.747 60.16 60.16-120.747 120.747 120.747 120.747-60.16 60.16z"
        />
      </SvgIcon>
    );
  })
);

export const FeedbackErrorOutline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FeedbackErrorOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M671.147 896h-318.293l-224.853-224.853v-318.293l224.853-224.853h318.293l224.853 224.853v318.293l-224.853 224.853zM810.667 388.267l-174.933-174.933h-247.467l-174.933 174.933v247.467l174.933 174.933h247.467l174.933-174.933v-247.467zM632.747 692.907l-120.747-120.747-120.747 120.747-60.16-60.16 120.747-120.747-120.747-120.747 60.16-60.16 120.747 120.747 120.747-120.747 60.16 60.16-120.747 120.747 120.747 120.747-60.16 60.16z"
        />
      </SvgIcon>
    );
  })
);
