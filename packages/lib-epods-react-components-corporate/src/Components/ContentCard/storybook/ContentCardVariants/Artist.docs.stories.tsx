import { StorybookImageMock } from '../../../CardSubcomponents/StorybookImageMock';
import React from 'react';
import { ContentCard, ContentCardContent } from '../..';
import { useStyletron } from '../../../../Themes';
import { CardTitleSubcomponent } from '../../../CardSubcomponents/Title';
import { CardSubcomponentProps } from '../../../CardSubcomponents/types';

export default {
	title: 'Cards/Content Card/Variants/Artist',
	component: ContentCard,
};

export const _Artist = ({ ...args }: CardSubcomponentProps) => {
	const [css] = useStyletron();
	return (
		<ContentCard {...args}>
			<StorybookImageMock />
			<ContentCardContent>
				<CardTitleSubcomponent>Report on e-GCC meeting</CardTitleSubcomponent>
			</ContentCardContent>
		</ContentCard>
	);
};
