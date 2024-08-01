import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'HistoryToggleOff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M644 198l42-74q-62-30-132-36v86q48 6 90 24zM174 470h-86q6-70 36-132l74 42q-18 42-24 90zM644 826l42 74q-62 30-132 36v-86q48-6 90-24zM850 554h86q-6 70-36 132l-74-42q18-42 24-90zM380 198l-42-74q62-30 132-36v86q-48 6-90 24zM470 850v86q-70-6-132-36l42-74q42 18 90 24zM784 718l74 44q-42 56-98 96l-42-74q38-28 66-66zM198 644l-74 42q-30-62-36-132h86q6 48 24 90zM850 470q-6-48-24-90l74-42q30 62 36 132h-86zM718 240l44-74q56 42 96 98l-74 42q-28-38-66-66zM306 784l-42 74q-58-42-98-98l74-42q28 36 66 66zM240 306l-74-42q42-56 98-98l42 74q-36 28-66 66zM554 726h-84v-232l182-182 60 60-158 158v196z"
        />
      </SvgIcon>
    );
  })
);

export const HistoryToggleOff = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'HistoryToggleOff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M644 198l42-74q-62-30-132-36v86q48 6 90 24zM174 470h-86q6-70 36-132l74 42q-18 42-24 90zM644 826l42 74q-62 30-132 36v-86q48-6 90-24zM850 554h86q-6 70-36 132l-74-42q18-42 24-90zM380 198l-42-74q62-30 132-36v86q-48 6-90 24zM470 850v86q-70-6-132-36l42-74q42 18 90 24zM784 718l74 44q-42 56-98 96l-42-74q38-28 66-66zM198 644l-74 42q-30-62-36-132h86q6 48 24 90zM850 470q-6-48-24-90l74-42q30 62 36 132h-86zM718 240l44-74q56 42 96 98l-74 42q-28-38-66-66zM306 784l-42 74q-58-42-98-98l74-42q28 36 66 66zM240 306l-74-42q42-56 98-98l42 74q-36 28-66 66zM554 726h-84v-232l182-182 60 60-158 158v196z"
        />
      </SvgIcon>
    );
  })
);
