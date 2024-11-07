import React from 'react';
import { CarouselNavigator } from '..';
import { CarouselNavigatorStandardProps } from '../types';


export default {
    title: 'Navigation/CarouselNavigator',
    component: CarouselNavigator,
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

export const _CarouselNavigator = ({ ...args }: CarouselNavigatorStandardProps) => {
    const mockLabels = [
         {id: 1, content: 'We have only just begun' }, , 
         { id: 2, content: 'Commited to excellence' }, 
         { id: 3, content: 'Have a novel idea? Check that is not taken' }, 
         { id: 4, content: 'Strategic Plan 2023' }, 
         { id: 5, content: 'Fifth topic name' }, 
         { id: 6, content: 'Sixth topic name' }, 
         { id: 7, content: 'Seventh topic name' }, 
        ];
    return (
        <div style={{ maxWidth: 'var(--epods--carouselNavigator-root-width)' }}>
            <CarouselNavigator key={JSON.stringify(args)} {...args}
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
                labelTabs={mockLabels}
                circular={true}
                mediaQuery={true}
                className={"mx-n-s"}
            />
        </div>
    );
};
