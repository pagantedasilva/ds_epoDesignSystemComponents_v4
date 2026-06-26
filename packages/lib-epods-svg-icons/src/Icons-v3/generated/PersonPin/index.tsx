/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const PersonPin = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="PersonPinIcon" ref={ref} {...props}>
        <path d="M384 171.09V190.08C384 232.96 299.09 256 256 256S128 232.96 128 189.86V171.09zM256 398.93A57.6 57.6 0 0 1 197.97 340.90C197.97 308.90 224 283.94 256 283.94S314.02 308.90 314.02 340.90S288 398.93 256 398.93M404.90 468.90C427.94 468.90 448 449.92 448 427.09V128C448 104.96 427.94 84.90 404.90 84.90H320L256 20.90L192 84.90H107.09A43.30 43.30 0 0 0 64 128V427.09A42.66 42.66 0 0 0 107.09 468.90zM404.90 468.90" />
      </SvgIcon>
    );
  })
);

PersonPin.displayName = 'PersonPin';

export { PersonPin };
export type { IconComponentProps } from '../types';
