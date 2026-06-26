/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const KeyboardVoice = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="KeyboardVoiceIcon" ref={ref} {...props}>
        <path d="M369.06 256H404.90A148.05 148.05 0 0 0 276.90 113.06V43.09H235.09V113.06A148.05 148.05 0 0 0 107.09 256H142.93C142.93 192 196.90 147.2 256 147.2S369.06 192 369.06 256M256 192C221.01 192 192 221.01 192 256V384C192 418.98 221.01 448 256 448S320 418.98 320 384V256C320 221.01 290.98 192 256 192M256 192" />
      </SvgIcon>
    );
  })
);

KeyboardVoice.displayName = 'KeyboardVoice';

export { KeyboardVoice };
export type { IconComponentProps } from '../types';
