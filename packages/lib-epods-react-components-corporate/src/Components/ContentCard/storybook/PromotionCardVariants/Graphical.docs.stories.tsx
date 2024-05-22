import { InsertPhotoOutline } from '@epo/epods-react-components-neutral/lib/Icons/InsertPhotoOutline';
import React from 'react';
import { ContentCard, ContentCardButtonMenu, ContentCardContent, ContentCardTag, ContentCardTitle } from '../..';
import { useStyletron } from '../../../../Themes';
import { Button } from '../../../Button';
import { ContentCardSubcomponentProps } from '../../types';

export default {
	title: 'Cards/Promotion Card/Variants/Graphical',
	component: ContentCard,
};

export const _Graphical = ({ ...args }: ContentCardSubcomponentProps) => {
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
				<ContentCardTitle>EPO & the world of tomorrow</ContentCardTitle>
			</ContentCardContent>
		</ContentCard>
	);
};
