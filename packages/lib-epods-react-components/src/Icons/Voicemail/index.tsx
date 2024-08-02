import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Voicemail'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M790 384c82 0 148 68 148 150s-66 148-148 148-150-66-150-148 68-150 150-150zM234 384c82 0 150 68 150 150s-68 148-150 148-148-66-148-148 66-150 148-150zM790 768c130 0 234-104 234-234s-104-236-234-236h-556c-130 0-234 106-234 236s104 234 234 234 236-104 236-234c0-56-20-110-54-150h192c-34 40-54 94-54 150 0 130 106 234 236 234z"
        />
      </SvgIcon>
    );
  })
);

export const Voicemail = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Voicemail'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M790 384c82 0 148 68 148 150s-66 148-148 148-150-66-150-148 68-150 150-150zM234 384c82 0 150 68 150 150s-68 148-150 148-148-66-148-148 66-150 148-150zM790 768c130 0 234-104 234-234s-104-236-234-236h-556c-130 0-234 106-234 236s104 234 234 234 236-104 236-234c0-56-20-110-54-150h192c-34 40-54 94-54 150 0 130 106 234 236 234z"
        />
      </SvgIcon>
    );
  })
);
