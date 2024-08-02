import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SpeakerPhone'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 170v342h-256v-342h256zM634 596c26 0 48-22 48-48v-414c0-26-22-48-48-48h-244c-26 0-48 22-48 48v414c0 26 22 50 48 50zM512 982c128 0 246-54 330-138l-60-60c-70 70-164 112-270 112s-200-42-270-112l-60 60c84 84 202 138 330 138zM298 722c54 54 130 88 214 88s160-34 214-88l-62-60c-38 38-92 62-152 62s-114-24-152-62z"
        />
      </SvgIcon>
    );
  })
);

export const SpeakerPhone = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SpeakerPhone'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 170v342h-256v-342h256zM634 596c26 0 48-22 48-48v-414c0-26-22-48-48-48h-244c-26 0-48 22-48 48v414c0 26 22 50 48 50zM512 982c128 0 246-54 330-138l-60-60c-70 70-164 112-270 112s-200-42-270-112l-60 60c84 84 202 138 330 138zM298 722c54 54 130 88 214 88s160-34 214-88l-62-60c-38 38-92 62-152 62s-114-24-152-62z"
        />
      </SvgIcon>
    );
  })
);
