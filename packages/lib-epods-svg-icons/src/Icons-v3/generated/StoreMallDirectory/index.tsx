/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const StoreMallDirectory = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="StoreMallDirectoryIcon" ref={ref} {...props}>
        <path d="M256 128V212.90H128V128zM448 212.90H427.09V84.90H384V212.90H299.09V84.90H84.90V212.90H64V256L84.90 363.09H427.09L448 256zM427.09 427.09V384H84.90V427.09zM427.09 427.09" />
      </SvgIcon>
    );
  })
);

StoreMallDirectory.displayName = 'StoreMallDirectory';

export { StoreMallDirectory };
export type { IconComponentProps } from '../types';
