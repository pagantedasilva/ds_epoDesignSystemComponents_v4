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
        <path d="M212.90 427.09H384V363.09H324.05L251.73 192H298.66V128H128V192H187.94L260.05 363.09H213.12zM212.90 427.09" />
      </SvgIcon>
    );
  })
);

FormatItalic.displayName = 'FormatItalic';

export { FormatItalic };
export type { IconComponentProps } from '../types';
