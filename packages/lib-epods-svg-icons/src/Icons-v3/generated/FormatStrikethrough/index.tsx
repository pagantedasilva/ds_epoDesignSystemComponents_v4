/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FormatStrikethrough = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FormatStrikethroughIcon" ref={ref} {...props}>
        <path d="M64 212.90V256H448V212.90zM107.09 427.09H404.90V363.09H299.09V299.09H212.90V363.09H107.09zM212.90 107.09V171.09H299.09V107.09zM212.90 107.09" />
      </SvgIcon>
    );
  })
);

FormatStrikethrough.displayName = 'FormatStrikethrough';

export { FormatStrikethrough };
export type { IconComponentProps } from '../types';
