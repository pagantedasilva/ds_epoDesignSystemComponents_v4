import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'OpenDossierOultine'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M255.995 597.333l-89.6-341.333v426.667h725.333c0 22.632-8.99 44.337-24.994 60.34s-37.709 24.994-60.339 24.994h-298.667l-85.333 85.333h-256c-22.632 0-44.337-8.99-60.34-24.994s-24.994-37.708-24.994-60.34v-512c0-22.63 8.991-44.335 24.994-60.339s37.708-24.994 60.34-24.994h640c38.4 0 72.533 25.6 81.067 64l98.133 362.667h-729.6zM806.395 256h-554.667l68.267 256h554.667l-68.267-256z"
        />
      </SvgIcon>
    );
  })
);

export const OpenDossierOultine = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'OpenDossierOultine'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M255.995 597.333l-89.6-341.333v426.667h725.333c0 22.632-8.99 44.337-24.994 60.34s-37.709 24.994-60.339 24.994h-298.667l-85.333 85.333h-256c-22.632 0-44.337-8.99-60.34-24.994s-24.994-37.708-24.994-60.34v-512c0-22.63 8.991-44.335 24.994-60.339s37.708-24.994 60.34-24.994h640c38.4 0 72.533 25.6 81.067 64l98.133 362.667h-729.6zM806.395 256h-554.667l68.267 256h554.667l-68.267-256z"
        />
      </SvgIcon>
    );
  })
);
