import { styled, StyletronComponent, useStyletron } from 'styletron-react';
import React from 'react';

import { RoleIndicator } from '@epo/epods-react-components/lib/Components/Role-indicator';

const ProposeAllocation = ({
  firstExaminer,
  secondExaminer,
  chairperson,
  currentUserId,
}: {
  firstExaminer?: any;
  secondExaminer?: any;
  chairperson?: any;
  currentUserId?: string;
}) => {
  const [css] = useStyletron();

  return (
    <ProposeAllocationWrapper>
      <span
        className={css({
          color: 'var(--epods--history-icon-color-bg)',
          fontSize: 'var(--epods--font-size-h2)',
          paddingRight: 'var(--epods--space-inset-xs2)',
        })}
      >
        ?
      </span>
      {firstExaminer && (
        <RoleIndicator
          className={css({
            width: 'auto !important',
            marginRight: 'var(--epods--space-inset-s) !important',
            marginLeft: 'var(--epods--space-inset-s) !important',
          })}
          asBadge
          outlined={firstExaminer?.id !== currentUserId}
          letterBreak
          clampLine={1}
          clampHeight={40}
          size="mini"
          name={`${firstExaminer?.firstName} ${firstExaminer?.lastName}`}
          code="1E"
          nameTooltipPlacement="right"
          tooltipPlacement="right"
        />
      )}
      {secondExaminer && (
        <RoleIndicator
          className={css({
            width: 'auto !important',
            marginRight: 'var(--epods--space-inset-s) !important',
          })}
          asBadge
          outlined={secondExaminer?.id !== currentUserId}
          letterBreak
          clampLine={1}
          clampHeight={40}
          size="mini"
          name={`${secondExaminer?.firstName} ${secondExaminer?.lastName}`}
          code="2E"
          nameTooltipPlacement="right"
          tooltipPlacement="right"
        />
      )}
      {chairperson && (
        <RoleIndicator
          className={css({ width: 'auto !important' })}
          asBadge
          outlined={chairperson?.id !== currentUserId}
          letterBreak
          clampLine={1}
          clampHeight={40}
          size="mini"
          name={`${chairperson?.firstName} ${chairperson?.lastName}`}
          code="CH"
          nameTooltipPlacement="right"
          tooltipPlacement="right"
        />
      )}
    </ProposeAllocationWrapper>
  );
};

const ProposeAllocationWrapper: StyletronComponent<any, any> = styled('div', {
  display: 'flex',
  width: '100%',
});

export default ProposeAllocation;
