import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const SidebarDocuments = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SidebarDocuments'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M317.525 256v512h167.381c69.163 0 126.592-21.205 172.331-63.616 45.696-42.24 68.565-101.547 68.565-177.92v-28.501c0-76.459-22.869-135.851-68.565-178.347-45.739-42.411-103.168-63.573-172.331-63.573h-167.381zM406.144 334.763h77.355c45.739 0 82.432 13.653 110.080 40.832s41.515 67.413 41.515 120.576v31.659c0 53.248-13.867 93.312-41.515 120.32-27.648 27.179-64.341 40.747-110.080 40.747h-77.312v-354.133z"
        />
      </SvgIcon>
    );
  })
);
