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
        <path d="M276.90 331.09C426.02 310.18 491.09 203.09 512 96C459.09 171.09 384 205.01 276.90 205.01V118.18L128 267.09L276.90 416zM148.90 352L64 267.09L148.90 182.18V118.18L0 267.09L148.90 416zM148.90 352" />
      </SvgIcon>
    );
  })
);

ReplyAll.displayName = 'ReplyAll';

export { ReplyAll };
export type { IconComponentProps } from '../types';
