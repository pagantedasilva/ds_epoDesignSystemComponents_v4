import React from 'react';
import { styled, StyletronComponent } from 'styletron-react';
import { verticalListSortingStrategy, horizontalListSortingStrategy, rectSortingStrategy } from '@dnd-kit/sortable';
import { IDummyProps } from './types';
import { Sortable, Props as SortableProps } from './Sortable';
import { MultipleContainers } from './MultipleContainers';
import { GridContainer, List } from './components';

const sortableGridProps: Partial<SortableProps> = {
    adjustScale: true,
    Container: (props: any) => <GridContainer {...props} columns={4} />,
    strategy: rectSortingStrategy,
    wrapperStyle: () => ({
        width: 84,
        height: 84,
    }),
};

const baseStyles: React.CSSProperties = {
    height: 150,
    width: 150,
};

const horizontalListProps: Partial<SortableProps> = {
    Container: (props: any) => <List horizontal {...props} />,
    itemCount: 7,
    getItemStyles: () => baseStyles,
    strategy: horizontalListSortingStrategy,
};

const verticalListProps: Partial<SortableProps> = {
    Container: (props: any) => <List {...props} />,
    strategy: verticalListSortingStrategy,
    itemCount: 10,
};

const StyledHeading: StyletronComponent<any> = styled('h2', {
    color: 'var(--epods--color-text-primary)',
    borderBottom: '1px solid var(--epods--color-bluegrey-100)',
    paddingBottom: '18px',
    marginTop: '5px',
    marginBottom: '18px',
});

export const View = (props: IDummyProps) => {
    return (
        <>
            <div>
                <div className="pb-m pt-0 px-m">
                    <StyledHeading className="h3">
                        Grid list
                    </StyledHeading>
                </div>
                <MultipleContainers
                    columns={4}
                    strategy={rectSortingStrategy}
                    wrapperStyle={() => ({
                        width: 84,
                        height: 84,
                    })}
                    minimal
                    vertical
                />
            </div>
            <div>
                <div className="pb-m pt-0 px-m">
                    <StyledHeading className="h3">
                        Horizontal list
                    </StyledHeading>
                </div>
                <Sortable {...horizontalListProps} />
            </div>
            <div className="pb-m">
                <div className="pb-m pt-0 px-m">
                    <StyledHeading className="h3">
                        Vertical list
                    </StyledHeading>
                </div>
                <div style={{ width: "390px" }}>
                    <Sortable {...verticalListProps} />
                </div>
            </div >
            <div className="pb-m">
                <div className="pb-m pt-0 px-m">
                    <StyledHeading className="h3">
                        Multiple Vertical list
                    </StyledHeading>
                </div>
                <MultipleContainers />
            </div >
        </>
    );
};
