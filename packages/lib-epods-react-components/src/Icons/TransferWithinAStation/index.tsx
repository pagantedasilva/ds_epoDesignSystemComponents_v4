import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'TransferWithinAStation'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M246 644l-118-602h90l74 342 92-86v-256h86v322l-88 88 26 128c56-68 138-110 232-110v84c-78 0-148 44-186 106l-40 68c-14 26-42 40-72 40-10 0-22-2-32-6l-224-92v-200h84v142l76 32zM406 790c-46 0-86 38-86 84s40 86 86 86 84-40 84-86-38-84-84-84zM832 182v74l106-106-106-108v76h-234v64h234zM704 362h234v-64h-234v-74l-106 106 106 108v-76z"
        />
      </SvgIcon>
    );
  })
);

export const TransferWithinAStation = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'TransferWithinAStation'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M246 644l-118-602h90l74 342 92-86v-256h86v322l-88 88 26 128c56-68 138-110 232-110v84c-78 0-148 44-186 106l-40 68c-14 26-42 40-72 40-10 0-22-2-32-6l-224-92v-200h84v142l76 32zM406 790c-46 0-86 38-86 84s40 86 86 86 84-40 84-86-38-84-84-84zM832 182v74l106-106-106-108v76h-234v64h234zM704 362h234v-64h-234v-74l-106 106 106 108v-76z"
        />
      </SvgIcon>
    );
  })
);
