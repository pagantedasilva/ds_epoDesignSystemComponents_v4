/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PermMedia = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PermMediaIcon" ref={ref} {...props}>
        <path d="M148.90 192.00H448L372.90 288.00L320 224.00L244.90 320.00zM468.90 427.09C491.94 427.09 512 407.04 512 384.00V171.09C512 148.05 491.94 128.00 468.90 128.00H128A43.94 43.94 0 0 0 84.90 171.09L85.97 427.09C85.97 449.92 105.17 468.90 128 468.90H256L299.09 427.09zM43.09 384.00V84.90H427.09V43.09H43.09A42.66 42.66 0 0 0 0 84.90V384.00zM43.09 384.00" />
      </SvgIcon>
    );
  })
);

PermMedia.displayName = 'PermMedia';

export { PermMedia };
export type { IconComponentProps } from '../types';
