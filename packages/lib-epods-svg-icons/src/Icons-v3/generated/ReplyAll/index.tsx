/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ReplyAll = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ReplyAllIcon" ref={ref} {...props}>
        <path d="M276.90 320C426.02 299.09 491.09 192 512 84.90C459.09 160 384 193.92 276.90 193.92V107.09L128 256L276.90 404.90zM148.90 340.90L64 256L148.90 171.09V107.09L0 256L148.90 404.90zM148.90 340.90" />
      </SvgIcon>
    );
  })
);

ReplyAll.displayName = 'ReplyAll';

export { ReplyAll };
export type { IconComponentProps } from '../types';
