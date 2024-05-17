import React from 'react';
import {
	ContentCard,
	ContentCardButtonMenu,
	ContentCardContent,
	ContentCardInformation,
	ContentCardNoMedia,
	ContentCardTag,
	ContentCardTagSection,
	ContentCardText,
	ContentCardTitle,
} from '../..';
import { Button } from '../../../Button';
import { Tag } from '../../../Tag';
import { ContentCardSubcomponentProps } from '../../types';

export default {
	title: 'Cards/Content Card/Variants/Press Release',
	component: ContentCard,
};

export const _PressRelease = ({ ...args }: ContentCardSubcomponentProps) => {
	return (
		<ContentCard {...args}>
			<ContentCardTag>Press Release</ContentCardTag>
			<ContentCardButtonMenu>
				<Button
					theme="secondary"
					iconAfter="more_horiz"
					aria-label="action_name"
					onlyIcon
					shape="pill"
					size="compact"
				/>
			</ContentCardButtonMenu>
			<ContentCardNoMedia />
			<ContentCardContent>
				<ContentCardInformation>
					<div className="d-flex align-items-center text-nowrap h6">19.11.2023</div>
				</ContentCardInformation>
				<ContentCardTitle>EPO Annual Review 2022 reflects organisation's rapid transformation</ContentCardTitle>
				<ContentCardText>
					The EPO published its Annual Review 2022 today. The publication highlights a year of rapid
					transformatio...
				</ContentCardText>
				<ContentCardTagSection className="pb-0">
					<Tag className="m-0" closeable={false}>
						Tag 1
					</Tag>
					<Tag className="m-0" closeable={false}>
						Tag 2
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
