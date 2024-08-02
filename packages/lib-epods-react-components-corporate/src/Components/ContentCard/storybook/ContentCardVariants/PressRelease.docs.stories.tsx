import React from 'react';
import {
  ContentCard,
  ContentCardButtonMenu,
  ContentCardContent,
  ContentCardNoMedia,
  ContentCardTag,
  ContentCardTagSection,
} from '../..';
import { Button } from '../../../Button';
import { CardInformationSubcomponent } from '../../../CardSubcomponents/Information';
import { CardTextSubcomponent } from '../../../CardSubcomponents/Text';
import { CardTitleSubcomponent } from '../../../CardSubcomponents/Title';
import { CardSubcomponentProps } from '../../../CardSubcomponents/types';
import { Tag } from '../../../Tag';

export default {
  title: 'Cards/Content Card/Variants/Press Release',
  component: ContentCard,
};

export const _PressRelease = ({ ...args }: CardSubcomponentProps) => {
  return (
    <ContentCard {...args}>
      <ContentCardTag>Press Release</ContentCardTag>
      <ContentCardButtonMenu>
        <Button
          theme="secondary"
          iconAfter="more_horiz"
          aria-label="action_name"
          onlyIcon
          shape="pill"
          size="compact"
        />
      </ContentCardButtonMenu>
      <ContentCardNoMedia />
      <ContentCardContent>
        <CardInformationSubcomponent>
          <div>19.11.2023</div>
        </CardInformationSubcomponent>
        <CardTitleSubcomponent>
          EPO Annual Review 2022 reflects organisation's rapid transformation
        </CardTitleSubcomponent>
        <CardTextSubcomponent>
          The EPO published its Annual Review 2022 today. The publication highlights a year of rapid transformatio...
        </CardTextSubcomponent>
        <ContentCardTagSection className="pb-0">
          <Tag className="m-0" closeable={false}>
            Tag 1
          </Tag>
          <Tag className="m-0" closeable={false}>
            Tag 2
          </Tag>
          <Tag className="m-0" closeable={false}>
            Tag 3
          </Tag>
          <Tag className="m-0" closeable={false}>
            Tag 4
          </Tag>
        </ContentCardTagSection>
      </ContentCardContent>
    </ContentCard>
  );
};
