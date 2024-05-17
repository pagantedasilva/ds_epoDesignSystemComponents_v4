import React from 'react';
import {
	ContentCard,
	ContentCardContent,
	ContentCardNoMedia,
	ContentCardTag,
	ContentCardTagSection,
	ContentCardText,
	ContentCardTitle,
} from '../..';
import { useStyletron } from '../../../../Themes';
import { Tag } from '../../../Tag';
import { ContentCardSubcomponentProps } from '../../types';

export default {
	title: 'Cards/Content Card/Variants/FAQ',
	component: ContentCard,
};

export const _FAQ = ({ ...args }: ContentCardSubcomponentProps) => {
	const [css] = useStyletron();
	return (
		<ContentCard {...args}>
			<ContentCardTag>FAQ</ContentCardTag>
			<ContentCardNoMedia />
			<ContentCardContent>
				<ContentCardTitle>EPO Annual Review 2022 reflects organisation's rapid transformation</ContentCardTitle>
				<ContentCardText>
					The EPO published its Annual Review 2022 today. The publication highlights a year of rapid
					transformatio...
				</ContentCardText>
				<ContentCardTagSection className="pb-0">
					<Tag className="m-0" closeable={false}>
						Award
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
