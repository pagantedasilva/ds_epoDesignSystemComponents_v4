import { LocationOn } from '@epo/epods-react-components/lib/Icons/LocationOn';
import { MIcon } from '@epo/epods-react-components/src/Components/Icon';
import { Implode } from '@epo/epods-react-components/src/Components/Implode';
import React from 'react';
import { ContentCard, ContentCardContent, ContentCardKeyPoints, ContentCardNoMedia, ContentCardTag } from '../..';
import { CardInformationSubcomponent } from '../../../CardSubcomponents/Information';
import { CardTextSubcomponent } from '../../../CardSubcomponents/Text';
import { CardTitleSubcomponent } from '../../../CardSubcomponents/Title';
import { CardSubcomponentProps } from '../../../CardSubcomponents/types';

export default {
  title: 'Cards/Content Card/Variants/Job Vacancies',
  component: ContentCard,
};

export const _JobVacancies = ({ ...args }: CardSubcomponentProps) => {
  return (
    <ContentCard {...args}>
      <ContentCardTag>Job vacancies</ContentCardTag>
      <ContentCardNoMedia />
      <ContentCardContent>
        <CardInformationSubcomponent>
          <div>19.11.2023</div>
        </CardInformationSubcomponent>
        <CardTitleSubcomponent>Team Managers Patent Examination</CardTitleSubcomponent>
        <ContentCardKeyPoints>
          <Implode separator={<MIcon icon="dot_view" size="11px" />} className="flex-wrap" listClassName="flex-wrap">
            <div>DG1</div>
            <div className="d-flex align-items-center text-nowrap">
              <LocationOn className="mr-xxxs" size="16px" />
              The Hague
            </div>
            <div className="d-flex align-items-center text-nowrap">
              <LocationOn className="mr-xxxs" size="16px" />
              Munich
            </div>
            <div>Job group 6</div>
            <div>Call for interest</div>
            <div>Closure 04.10.2020</div>
          </Implode>
        </ContentCardKeyPoints>
        <CardTextSubcomponent>
          The EPO published its Annual Review 2022 today. The publication highlights a year of rapid transformatio...
        </CardTextSubcomponent>
      </ContentCardContent>
    </ContentCard>
  );
};
