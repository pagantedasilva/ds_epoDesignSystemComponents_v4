import React from 'react';
import { verticalListSortingStrategy, horizontalListSortingStrategy, rectSortingStrategy } from '@dnd-kit/sortable';
import { Sortable, Props as SortableProps } from './Sortable';
import { GridContainer, List } from './components';
import { MultipleContainers } from './MultipleContainers';

const baseStyles: React.CSSProperties = {
    height: 150,
    width: 150,
};

const verticalListProps: Partial<SortableProps> = {
    Container: (props: any) => <List {...props} />,
    strategy: verticalListSortingStrategy,
};

const horizontalListProps: Partial<SortableProps> = {
    Container: (props: any) => <List horizontal {...props} />,
    getItemStyles: () => baseStyles,
    strategy: horizontalListSortingStrategy,
};

const VerticalLayout = (itemCount: number) => {
	return (
		<Sortable {...verticalListProps} itemCount={itemCount} />
	);
};

const HorizontalLayout = (itemCount: number) => {
	return (
		<Sortable {...horizontalListProps} itemCount={itemCount} />
	);
};

const GridLayout = () => {
	return (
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
	);
};

const MultipleVerticalLayout = () => {
	return (
		<MultipleContainers />
	);
};

export const getDndTemplate = (props: any) => {
    const { itemCount } = props;
    let dndStyle: any;

    switch (props.dndTemplate) {
        case 'Vertical':
            dndStyle = VerticalLayout(itemCount);
            break;

        case 'Horizontal':
            dndStyle = HorizontalLayout(itemCount);
            break;

        case 'Grid':
            dndStyle = GridLayout();
            break;

        case 'MultipleVertical':
            dndStyle = MultipleVerticalLayout();
            break;

        default:
            dndStyle = {};
            break;
    }

    return dndStyle;
};
