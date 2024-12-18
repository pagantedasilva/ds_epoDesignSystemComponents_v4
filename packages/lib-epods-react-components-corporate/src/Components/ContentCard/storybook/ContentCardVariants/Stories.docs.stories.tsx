import React from 'react';
import {
  ContentCard,
  ContentCardOverlay,
  ContentCardOverlayDivider,
  ContentCardOverlayText,
  ContentCardOverlayTitle,
  ContentCardTag,
} from '../..';
import { useStyletron } from '../../../../Themes';
import { StorybookImageMock } from '../../../CardSubcomponents/StorybookImageMock';
import { CardSubcomponentProps } from '../../../CardSubcomponents/types';

export default {
  title: 'Cards/Content Card/Variants/Stories',
  component: ContentCard,
};

export const _Stories = ({ ...args }: CardSubcomponentProps) => {
  const [css] = useStyletron();
  return (
    <ContentCard {...args}>
      <ContentCardTag>Stories</ContentCardTag>
      <StorybookImageMock
        className={css({
          height: 'var(--epods-contentcard-overlay-height) !important',
        })}
      />
      <ContentCardOverlay>
        <ContentCardOverlayTitle>In search of a better tomorrow</ContentCardOverlayTitle>
        <ContentCardOverlayDivider />
        <ContentCardOverlayText>
          Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et
          dolore magna aliquyam erat, sed diam voluptua.
        </ContentCardOverlayText>
      </ContentCardOverlay>
    </ContentCard>
  );
};
