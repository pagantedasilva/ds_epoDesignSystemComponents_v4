import React from 'react';
import { Tooltip } from '../../../Tooltip';
import { MIcon } from '../../../Icon';
import { MARGIN_BOTTOM_DEPRECATION_NOTE } from '../config/argTypes';
import { TypographyMetricRow } from './types';

export const MbHeaderTemplate = () => (
  <div className="d-flex gap-s">
    <span>{'Margin bottom'}</span>
    <Tooltip content={MARGIN_BOTTOM_DEPRECATION_NOTE}>
      <span>
        <MIcon icon="info_outline" color="warning" />
      </span>
    </Tooltip>
  </div>
);

export const CodeBlock = ({ value }: { value: string | number }) => {
  return (
    <div id="copy-block" className="d-flex p-s bg-canvas rounded-sm">
      <code style={{ fontSize: '10px' }}>{String(value)}</code>
    </div>
  );
};

export const VariantBodyTemplate = (row: TypographyMetricRow) => {
  let isCustom =
    row.groupKey === 'C5s' ||
    row.sizeKey === 'large' ||
    (row.groupKey === 'Paragraph' && (row.sizeKey === 'mini' || row.sizeKey === 'compact'));

  return (
    <div className="d-flex gap-s">
      <div className="c6">
        {row.sizeKey} {isCustom ? '(custom)' : ''}
      </div>
    </div>
  );
};
