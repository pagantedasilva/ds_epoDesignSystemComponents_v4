/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ChromeReaderMode = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ChromeReaderModeIcon" ref={ref} {...props}>
        <path d="M448 117.54V394.45H256V117.54zM448 437.54C471.04 437.54 491.09 417.49 491.09 394.45V117.54C491.09 94.50 471.04 74.45 448 74.45H64A43.94 43.94 0 0 0 20.90 117.54V394.45C20.90 417.49 40.96 437.54 64 437.54zM276.90 213.54H427.09V181.54H276.90zM276.90 319.36H427.09V287.36H276.90zM276.90 266.45H427.09V234.45H276.90zM276.90 266.45" />
      </SvgIcon>
    );
  })
);

ChromeReaderMode.displayName = 'ChromeReaderMode';

export { ChromeReaderMode };
export type { IconComponentProps } from '../types';
