/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const FilterCenterFocus = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="FilterCenterFocusIcon" ref={ref} {...props}>
        <path d="M256 320C290.98 320 320 290.98 320 256S290.98 192 256 192S192 221.01 192 256S221.01 320 256 320M404.90 107.09V192H448V107.09C448 84.05 427.94 64 404.90 64H320V107.09zM404.90 448C427.94 448 448 427.94 448 404.90V320H404.90V404.90H320V448zM107.09 404.90V320H64V404.90C64 427.94 84.05 448 107.09 448H192V404.90zM107.09 192V107.09H192V64H107.09A43.94 43.94 0 0 0 64 107.09V192zM107.09 192" />
      </SvgIcon>
    );
  })
);

FilterCenterFocus.displayName = 'FilterCenterFocus';

export { FilterCenterFocus };
export type { IconComponentProps } from '../types';
