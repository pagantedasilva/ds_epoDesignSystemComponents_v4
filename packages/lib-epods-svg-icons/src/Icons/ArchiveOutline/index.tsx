import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const ArchiveOutline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ArchiveOutline'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M876.373 800.853l-59.307 71.68c-11.52 14.507-29.013 23.467-49.067 23.467h-512c-20.053 0-37.547-8.96-49.493-23.467l-58.88-71.68c-12.373-14.507-19.627-33.707-19.627-54.187v-533.333c0-46.933 38.4-85.333 85.333-85.333h597.333c46.933 0 85.333 38.4 85.333 85.333v533.333c0 20.48-7.253 39.68-19.627 54.187zM266.24 810.667h491.52l34.56-41.387h-560.213l34.133 41.387zM213.333 213.333v469.333h597.333v-469.333h-597.333zM573.867 597.333h-123.733v-128h-108.8l170.667-170.667 170.667 170.667h-108.8z" />
      </SvgIcon>
    );
  })
);
