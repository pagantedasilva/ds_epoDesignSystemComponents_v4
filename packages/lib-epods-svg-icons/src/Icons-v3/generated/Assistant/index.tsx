/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const Assistant = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="AssistantIcon" ref={ref} {...props}>
        <path d="M296.10 236.8L384 277.12L296.10 317.22L256 404.90L216.10 317.01L128 276.90L216.10 237.01L256 148.90zM404.90 468.90C427.94 468.90 448 449.92 448 427.09V128C448 104.96 427.94 84.90 404.90 84.90H320L256 20.90L192 84.90H107.09A43.94 43.94 0 0 0 64 128V427.09C64 449.92 84.05 468.90 107.09 468.90zM404.90 468.90" />
      </SvgIcon>
    );
  })
);

Assistant.displayName = 'Assistant';

export { Assistant };
export type { IconComponentProps } from '../types';
