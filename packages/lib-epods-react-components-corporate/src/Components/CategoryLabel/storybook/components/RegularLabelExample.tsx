import React from 'react';
import { useStyletron } from 'styletron-react';
import { CategoryLabel } from '../..';
import { Chip } from '../../../Chip';
import { IconButton } from '../../../IconButton';
import { styles } from './styles';
import { CategoryLabelProps } from '../../types';

export const RegularLabelExample = ({ position = 'left' }: { position?: CategoryLabelProps['position'] }) => {
  const [css] = useStyletron();

  const chips = ['Chip 1', 'Chip 2', 'Chip 3', 'Chip 4'];

  return (
    <div className={css(styles.cardSection)}>
      <div className={css(styles.topSection)}>
        <CategoryLabel
          position={position}
          className={`position-absolute ${css(position === 'left' ? { left: 0 } : { right: 0 })}`}
        >
          Press Release
        </CategoryLabel>

        <div
          className={css({
            ...styles.cardContextMenu,
            ...(position === 'left'
              ? {
                  right: 'var(--epods--space-inset-s2)',
                }
              : { left: 'var(--epods--space-inset-s2)' }),
          })}
        >
          <IconButton icon="search" color="#fff" shape="circular" theme="secondary" />
        </div>
      </div>

      <div className={css(styles.contentSection)}>
        <div className={css(styles.cardText)}>
          <time className={css(styles.dateText)}>19.11.2023</time>
          <div className={css(styles.epoAnnualReview)}>
            EPO Annual Review 2022 reflects organisation's rapid transformation
          </div>
          <div className={css(styles.theEpoPublished)}>
            The EPO published its Annual Review 2022 today. The publication highlights a year of rapid transformatio...
          </div>
        </div>

        <div className={css(styles.chipgroup)}>
          {chips.map((label, idx) => (
            <Chip key={idx}>{label}</Chip>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RegularLabelExample;
