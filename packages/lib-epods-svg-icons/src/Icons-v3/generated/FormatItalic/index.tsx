/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FormatItalic = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FormatItalicIcon" ref={ref} {...props}>
        <path d="M212.90 405.54H384V341.54H324.05L251.73 170.45H298.66V106.45H128V170.45H187.94L260.05 341.54H213.12zM212.90 405.54" />
      </SvgIcon>
    );
  })
);

FormatItalic.displayName = 'FormatItalic';

export { FormatItalic };
export type { IconComponentProps } from '../types';
