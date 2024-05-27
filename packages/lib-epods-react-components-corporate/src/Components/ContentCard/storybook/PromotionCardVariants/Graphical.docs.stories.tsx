import { InsertPhotoOutline } from '@epo/epods-react-components-neutral/lib/Icons/InsertPhotoOutline';
import React from 'react';
import { ContentCard, ContentCardButtonMenu, ContentCardContent, ContentCardTag } from '../..';
import { useStyletron } from '../../../../Themes';
import { Button } from '../../../Button';
import { CardTitleSubcomponent } from '../../../CardSubcomponents/Title';
import { CardSubcomponentProps } from '../../../CardSubcomponents/utils/functions';

export default {
	title: 'Cards/Promotion Card/Variants/Graphical',
	component: ContentCard,
};

export const _Graphical = ({ ...args }: CardSubcomponentProps) => {
	const [css] = useStyletron();
	return (
		<ContentCard {...args}>
			<ContentCardTag>Photos</ContentCardTag>
			<ContentCardButtonMenu>
				<Button
					theme="secondary"
					iconAfter="zoom_in"
					aria-label="action_name"
					onlyIcon
					shape="pill"
					size="compact"
				/>
				<Button
					theme="secondary"
					iconAfter="more_horiz"
					aria-label="action_name"
					onlyIcon
					shape="pill"
					size="compact"
				/>
			</ContentCardButtonMenu>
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
				<CardTitleSubcomponent>EPO & the world of tomorrow</CardTitleSubcomponent>
			</ContentCardContent>
		</ContentCard>
	);
};
