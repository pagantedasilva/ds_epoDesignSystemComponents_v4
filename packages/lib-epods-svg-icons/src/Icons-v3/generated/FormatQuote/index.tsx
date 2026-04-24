/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FormatQuote = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FormatQuoteIcon" ref={ref} {...props}>
        <path d="M299.09 148.90L340.90 235.09H276.90V363.09H404.90V235.09L363.09 148.90zM128 148.90L171.09 235.09H107.09V363.09H235.09V235.09L192 148.90zM128 148.90" />
      </SvgIcon>
    );
  })
);

FormatQuote.displayName = 'FormatQuote';

export { FormatQuote };
export type { IconComponentProps } from '../types';
