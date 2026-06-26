/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Voicemail = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="VoicemailIcon" ref={ref} {...props}>
        <path d="M395.09 192A74.66 74.66 0 0 1 468.90 267.09A73.81 73.81 0 0 1 395.09 340.90A74.66 74.66 0 0 1 320 267.09C320 225.92 354.13 192 395.09 192M116.90 192C158.08 192 192 226.13 192 267.09A74.66 74.66 0 0 1 116.90 340.90A73.81 73.81 0 0 1 43.09 267.09A74.66 74.66 0 0 1 116.90 192M395.09 384A116.48 116.48 0 0 0 512 267.09A117.33 117.33 0 0 0 395.09 148.90H116.90A117.33 117.33 0 0 0 0 267.09A116.48 116.48 0 0 0 116.90 384A117.33 117.33 0 0 0 208 192H304A117.33 117.33 0 0 0 395.09 384M395.09 384" />
      </SvgIcon>
    );
  })
);

Voicemail.displayName = 'Voicemail';

export { Voicemail };
export type { IconComponentProps } from '../types';
