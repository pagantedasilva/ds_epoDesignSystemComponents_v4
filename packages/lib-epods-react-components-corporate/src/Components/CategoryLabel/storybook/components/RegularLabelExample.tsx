import React from 'react';
import { useStyletron } from 'styletron-react';
import { CategoryLabel } from '../..';
import { Chip } from '../../../Chip';
import { IconButton } from '../../../IconButton';
import { styles } from './styles';

export const RegularLabelExample = () => {
  const [css] = useStyletron();

  const chips = ['Chip 1', 'Chip 2', 'Chip 3', 'Chip 4'];

  return (
    <div className={css(styles.cardSection)}>
      <div className={css(styles.topSection)}>
        <div className={css(styles.CategoryLabel)}>
          <CategoryLabel>Press Release</CategoryLabel>
        </div>
        <div className={css(styles.cardContextMenu)}>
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
