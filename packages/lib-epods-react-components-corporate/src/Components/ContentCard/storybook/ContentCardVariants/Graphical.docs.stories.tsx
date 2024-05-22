import React from 'react';
import {
	ContentCard,
	ContentCardButtonMenu,
	ContentCardContent,
	ContentCardTag,
	ContentCardTagSection,
	ContentCardTitle,
} from '../..';
import { Button } from '../../../Button';
import { InsertPhotoOutline } from '@epo/epods-react-components-neutral/lib/Icons/InsertPhotoOutline';
import { useStyletron } from '../../../../Themes';
import { Tag } from '../../../Tag';
import { ContentCardSubcomponentProps } from '../../types';

export default {
	title: 'Cards/Content Card/Variants/Graphical',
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
				<ContentCardTagSection className="pb-0">
					<Tag className="m-0" closeable={false}>
						2023
					</Tag>
					<Tag className="m-0" closeable={false}>
						Statistics
					</Tag>
					<Tag className="m-0" closeable={false}>
						Tag 3
					</Tag>
					<Tag className="m-0" closeable={false}>
						Tag 4
					</Tag>
				</ContentCardTagSection>
			</ContentCardContent>
		</ContentCard>
	);
};
