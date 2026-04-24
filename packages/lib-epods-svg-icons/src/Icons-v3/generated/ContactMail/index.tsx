/**
 * Do not edit the file directly, it was auto-generated
 */

import React from 'react';
import { SvgIcon } from '../SvgIcon';
import type { IconComponentProps } from '../types';

const VIEW_BOX = '0 0 512 512';

const ContactMail = React.memo(
  React.forwardRef<SVGSVGElement, IconComponentProps>((props, ref) => {
    return (
      <SvgIcon viewBox={VIEW_BOX} data-testid="ContactMailIcon" ref={ref} {...props}>
        <path d="M468.90 256V384H299.09V256zM299.09 128V148.90C299.09 192 213.97 215.04 171.09 215.04C128 215.04 43.09 192 43.09 148.90V128zM171.09 384C136.10 384 107.09 354.98 107.09 320S136.10 256 171.09 256S235.09 285.01 235.09 320S206.08 384 171.09 384M468.90 448C491.94 448 512 427.94 512 404.90V107.09C512 84.05 491.94 64 468.90 64H43.09A43.94 43.94 0 0 0 0 107.09V404.90C0 427.94 20.05 448 43.09 448zM448 340.90L384 299.09L320 340.90V363.09L384 320L448 363.09zM448 340.90" />
      </SvgIcon>
    );
  })
);

ContactMail.displayName = 'ContactMail';

export { ContactMail };
export type { IconComponentProps } from '../types';
