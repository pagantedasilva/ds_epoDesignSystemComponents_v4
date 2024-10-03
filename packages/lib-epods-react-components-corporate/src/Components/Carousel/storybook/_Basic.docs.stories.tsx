import React from 'react';

import { ThumbUp } from '@epo/epods-react-components/lib/Icons/ThumbUp';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { Implode } from '@epo/epods-react-components/lib/Components/Implode';
import { PrimeCarousel } from '..';

import { ContentCard } from '../../ContentCard';
import { PrimeCarouselStandardProps } from '../types';
import { CardTitleSubcomponent } from '../../CardSubcomponents/Title';
import { CardInformationSubcomponent } from '../../CardSubcomponents/Information';
import { StorybookImageMock } from '../../CardSubcomponents/StorybookImageMock';

export default {
    title: 'Navigation/Carousel',
    component: PrimeCarousel,
    argTypes: {
        infiniteLoop: {
            description: 'Set if the carousel loops',
            table: {
                type: {
                    summary: 'Boolean',
                },
                defaultValue: {
                    summary: true,
                },
            },
            defaultValue: true,
            control: { type: 'boolean' },
        },
        overrides: { table: { disable: false } },
    },
};

const StoryCard = (likes: number) => {
    return (
        <ContentCard
            key={`storybook-primecarousel-${likes}`}
            style={{ '--epods--contentcard-root-width': 'none', border: 'none' }}
            className="m-s"
        >
            <StorybookImageMock className="mx-l" />
            <div className="pt-s">
                <CardInformationSubcomponent className="mb-xxs">
                    <Implode separator={<MIcon icon="dot_view" size="11px" />} className="flex-wrap" listClassName="flex-wrap">
                        <div>23.01.2023</div>
                        <div>10:30 min</div>
                        <div className="d-flex align-items-center text-nowrap">
                            <ThumbUp className="m-xxxs" size="16px" /> {likes}
                        </div>
                    </Implode>
                </CardInformationSubcomponent>
                <CardTitleSubcomponent>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore.
                </CardTitleSubcomponent>
            </div>
        </ContentCard>
    );
};

export const _Carousel = ({ ...args }: PrimeCarouselStandardProps) => {
    const mockLikes = [3, 5, 7, 9, 11, 13, 15];
    return (
        <div style={{ maxWidth: 'var(--epods--primecarousel-root-width)' }}>
            <PrimeCarousel key={JSON.stringify(args)} {...args}
                responsiveOptions={[
                    {
                        breakpoint: '10000px',
                        numVisible: 3,
                        numScroll: 3
                    },
                    {
                        breakpoint: '768px',
                        numVisible: 1,
                        numScroll: 1
                    }
                ]}
                value={mockLikes}
                itemTemplate={StoryCard}
                circular={true}
                className={"mx-n-s"}
            />
        </div>
    );
};
