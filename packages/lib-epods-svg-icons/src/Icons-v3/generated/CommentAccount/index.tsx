/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const CommentAccount = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="CommentAccountIcon" ref={ref} {...props}>
        <path d="M192 42.66A21.33 21.33 0 0 0 170.66 64V128H85.33A42.66 42.66 0 0 0 42.66 170.66V426.66C42.66 450.13 61.86 469.33 85.33 469.33H426.66A42.66 42.66 0 0 0 469.33 426.66V170.66A42.66 42.66 0 0 0 426.66 128H296.53L217.6 48.85Q210.98 42.66 202.66 42.66zM341.33 213.33V234.66C341.33 263.04 284.37 277.33 256 277.33S170.66 263.04 170.66 234.66V213.33zM256 384A42.66 42.66 0 1 1 256 298.66A42.66 42.66 0 0 1 256 384M256 384" />
      </SvgIcon>
    );
  })
);

CommentAccount.displayName = 'CommentAccount';

export { CommentAccount };
export type { IconComponentProps } from '../types';
