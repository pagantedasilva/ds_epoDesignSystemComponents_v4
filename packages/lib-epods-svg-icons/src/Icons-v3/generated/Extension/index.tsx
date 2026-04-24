/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Extension = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ExtensionIcon" ref={ref} {...props}>
        <path d="M425.81 265.81A54.18 54.18 0 0 0 480 212.90A54.18 54.18 0 0 0 425.81 160.00H393.81V73.81C393.81 50.98 374.82 32.00 352 32.00H270.93V64.00C270.93 96.00 244.90 120.96 212.90 120.96A57.6 57.6 0 0 1 154.88 63.99V31.99H73.81A42.66 42.66 0 0 0 32 73.81V154.88H64C96 154.88 120.96 180.90 120.96 212.90S96 270.93 64 270.93H32V352C32 374.82 50.98 393.81 73.81 393.81H160V425.81A54.18 54.18 0 0 0 212.90 480.00A54.18 54.18 0 0 0 265.81 425.81V393.81H352C374.82 393.81 393.81 374.82 393.81 352.00V265.81zM425.81 265.81" />
      </SvgIcon>
    );
  })
);

Extension.displayName = 'Extension';

export { Extension };
export type { IconComponentProps } from '../types';
