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
        <path d="M448 107.09V384H256V107.09zM448 427.09C471.04 427.09 491.09 407.04 491.09 384V107.09C491.09 84.05 471.04 64 448 64H64A43.94 43.94 0 0 0 20.90 107.09V384C20.90 407.04 40.96 427.09 64 427.09zM276.90 203.09H427.09V171.09H276.90zM276.90 308.90H427.09V276.90H276.90zM276.90 256H427.09V224H276.90zM276.90 256" />
      </SvgIcon>
    );
  })
);

ChromeReaderMode.displayName = 'ChromeReaderMode';

export { ChromeReaderMode };
export type { IconComponentProps } from '../types';
