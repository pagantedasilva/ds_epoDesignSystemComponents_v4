import { styled } from 'styletron-react';
import { HistoryMode } from '../types';

export default styled<'div', { mode?: HistoryMode }>('div', ({ mode }) => ({
  backgroundColor: 'var(--epods--color-grey-0)',
  display: mode === 'list' ? 'flex' : mode,
  gridGap: '0px',
  gridTemplateColumns: 'repeat(auto-fill, minmax(384px, 1fr))',
  gridAutoRows: 'minmax(calc(20px * 4),auto)',
  flexDirection: 'column',
  overflowY: 'auto',
  margin: '12px',
  paddingTop: '0',
  position: 'relative',
}));
