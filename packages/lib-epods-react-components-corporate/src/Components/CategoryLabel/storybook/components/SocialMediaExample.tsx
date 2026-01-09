import { MIcon } from '@epo/epods-react-components/src/Components/Icon';
import React from 'react';
import { useStyletron } from 'styletron-react';
import { CategoryLabel } from '../..';
import { CategoryLabelProps } from '../../types';
import { styles } from './styles';

export const SocialMediaExample = ({ type, text, platform }: CategoryLabelProps & { text?: string }) => {
  const [css] = useStyletron();

  return (
    <div className={css({ ...styles.cardSection, width: '384px' })}>
      <div className={css(styles.mediaWrapper)}>
        <img src="https://picsum.photos/384/214" className={css(styles.mediaImage)} />

        <div className={css(styles.CategoryLabel)}>
          <CategoryLabel type={type}>{text}</CategoryLabel>
        </div>
        <div className={css(styles.facebookBadge)}>
          <CategoryLabel type="social-media" platform={platform} />
        </div>
      </div>

      <div className={css(styles.contentSection)}>
        <div className={css(styles.cardText)}>
          <time className={css(styles.dateText)}>30.01.2023</time>
          <div className={css(styles.epoAnnualReview)}>Long night of museums in Munich</div>
          <div className={css(styles.theEpoPublished)}>
            If you know of any SMEs or <span className={css(styles.link)}>#startups</span> in the field of{' '}
            <span className={css(styles.link)}>#3Dprinting</span>, share this playlist with them. It include expert
            advice on trends, IP rights & new economic models: <span className={css(styles.link)}>bit.ly/3jEBF0W</span>
          </div>
        </div>
        <div className={css(styles.footer)}>
          <div className={css(styles.avatar)}>
            <MIcon icon="smart_assistant_logo" size="var(--epods--icon-small)" color="#fff" />
          </div>
          <div className={css(styles.accountName)}>EuropeanPatentOffice @EPOorg</div>
        </div>
      </div>
    </div>
  );
};

export default SocialMediaExample;
