import React from 'react';
import { ContentCard, ContentCardButtonMenu, ContentCardContent, ContentCardTag, ContentCardTagSection } from '../..';
import { Button } from '../../../Button';
import { StorybookImageMock } from '../../../CardSubcomponents/StorybookImageMock';
import { CardTitleSubcomponent } from '../../../CardSubcomponents/Title';
import { CardSubcomponentProps } from '../../../CardSubcomponents/types';
import { Tag } from '../../../Tag';

export default {
  title: 'Cards/Content Card/Variants/Graphical',
  component: ContentCard,
};

export const _Graphical = ({ ...args }: CardSubcomponentProps) => {
  return (
    <ContentCard {...args}>
      <ContentCardTag>Photos</ContentCardTag>
      <ContentCardButtonMenu>
        <Button theme="secondary" iconAfter="zoom_in" aria-label="action_name" onlyIcon shape="pill" size="compact" />
        <Button
          theme="secondary"
          iconAfter="more_horiz"
          aria-label="action_name"
          onlyIcon
          shape="pill"
          size="compact"
        />
      </ContentCardButtonMenu>
      <StorybookImageMock />
      <ContentCardContent>
        <CardTitleSubcomponent>EPO & the world of tomorrow</CardTitleSubcomponent>
        <ContentCardTagSection className="pb-0">
          <Tag className="m-0" closeable={false}>
            2023
          </Tag>
          <Tag className="m-0" closeable={false}>
            Statistics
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
