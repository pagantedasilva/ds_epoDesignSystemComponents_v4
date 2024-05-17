import React from 'react';
import { ContentCard, ContentCardContent, ContentCardTitle } from '../..';
import { InsertPhotoOutline } from '@epo/epods-react-components-neutral/lib/Icons/InsertPhotoOutline';
import { useStyletron } from '../../../../Themes';
import { ContentCardSubcomponentProps } from '../../types';

export default {
	title: 'Cards/Content Card/Variants/Artist',
	component: ContentCard,
};

export const _Artist = ({ ...args }: ContentCardSubcomponentProps) => {
	const [css] = useStyletron();
	return (
		<ContentCard {...args}>
			<div
				className={css({
					height: '216px',
					display: 'flex',
					justifyContent: 'center',
					alignItems: 'center',
					backgroundColor: '#E9EEF1',
				})}
			>
				<InsertPhotoOutline color="#BABEC1" size="180px" />
			</div>
			<ContentCardContent>
				<ContentCardTitle>Report on e-GCC meeting</ContentCardTitle>
			</ContentCardContent>
		</ContentCard>
	);
};
