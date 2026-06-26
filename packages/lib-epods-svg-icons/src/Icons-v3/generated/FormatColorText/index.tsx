/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FormatColorText = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FormatColorTextIcon" ref={ref} {...props}>
        <path d="M204.8 256H307.2L256 391.04zM235.09 448H276.90L394.02 148.90H346.02L322.98 212.90H189.01L164.90 148.90H116.90zM0 84.90H512V0H0zM0 84.90" />
      </SvgIcon>
    );
  })
);

FormatColorText.displayName = 'FormatColorText';

export { FormatColorText };
export type { IconComponentProps } from '../types';
