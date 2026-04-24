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
        <path d="M64 201.81V244.90H448V201.81zM107.09 416H404.90V352H299.09V288H212.90V352H107.09zM212.90 96V160H299.09V96zM212.90 96" />
      </SvgIcon>
    );
  })
);

FormatStrikethrough.displayName = 'FormatStrikethrough';

export { FormatStrikethrough };
export type { IconComponentProps } from '../types';
