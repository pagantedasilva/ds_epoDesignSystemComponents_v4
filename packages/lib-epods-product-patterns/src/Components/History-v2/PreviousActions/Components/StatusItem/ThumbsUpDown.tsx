import React from 'react';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';

const ThumbsUpDown = ({ isUp, dataQa }: { isUp?: boolean; dataQa?: string }) => (
  <>
    {isUp ? (
      <MIcon icon="thumb_up" data-qa={dataQa} style={{ color: 'var(--epods--color-green-800)' }} />
    ) : (
      <MIcon icon="thumb_down" data-qa={dataQa} style={{ color: 'var(--epods--color-red-900)' }} />
    )}
  </>
);

export default ThumbsUpDown;
