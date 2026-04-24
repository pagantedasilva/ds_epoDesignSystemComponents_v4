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
        <path d="M369.06 266.45H404.90A148.05 148.05 0 0 0 276.90 123.52V53.54H235.09V123.52A148.05 148.05 0 0 0 107.09 266.45H142.93C142.93 202.45 196.90 157.65 256 157.65S369.06 202.45 369.06 266.45M256 202.45C221.01 202.45 192 231.46 192 266.45V394.45C192 429.44 221.01 458.45 256 458.45S320 429.44 320 394.45V266.45C320 231.46 290.98 202.45 256 202.45M256 202.45" />
      </SvgIcon>
    );
  })
);

KeyboardVoice.displayName = 'KeyboardVoice';

export { KeyboardVoice };
export type { IconComponentProps } from '../types';
