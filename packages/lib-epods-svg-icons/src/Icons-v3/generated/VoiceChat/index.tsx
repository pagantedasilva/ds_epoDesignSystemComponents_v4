/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const VoiceChat = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="VoiceChatIcon" ref={ref} {...props}>
        <path d="M384 212.90V384L299.09 315.94V384H128V212.90H299.09V282.02zM427.09 468.90C449.92 468.90 468.90 449.92 468.90 427.09V171.09C468.90 148.05 449.92 128 427.09 128H128L43.09 43.09V427.09C43.09 449.92 62.08 468.90 84.90 468.90zM427.09 468.90" />
      </SvgIcon>
    );
  })
);

VoiceChat.displayName = 'VoiceChat';

export { VoiceChat };
export type { IconComponentProps } from '../types';
