import { InsertPhotoOutline } from '@epo/epods-react-components-neutral/lib/Icons/InsertPhotoOutline';
import React from 'react';
import { ContentCard, ContentCardContent } from '../..';
import { useStyletron } from '../../../../Themes';
import { CardTitleSubcomponent } from '../../../CardSubcomponents/Title';
import { CardSubcomponentProps } from '../../../CardSubcomponents/utils/functions';

export default {
	title: 'Cards/Content Card/Variants/Artist',
	component: ContentCard,
};

export const _Artist = ({ ...args }: CardSubcomponentProps) => {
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
				<CardTitleSubcomponent>Report on e-GCC meeting</CardTitleSubcomponent>
			</ContentCardContent>
		</ContentCard>
	);
};
