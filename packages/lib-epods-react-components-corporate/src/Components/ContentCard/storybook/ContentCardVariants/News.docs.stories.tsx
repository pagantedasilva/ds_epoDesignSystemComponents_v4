import React from 'react';
import {
	ContentCard,
	ContentCardContent,
	ContentCardInformation,
	ContentCardTag,
	ContentCardTagSection,
	ContentCardText,
	ContentCardTitle,
} from '../..';
import { InsertPhotoOutline } from '@epo/epods-react-components-neutral/lib/Icons/InsertPhotoOutline';
import { ThumbUp } from '@epo/epods-react-components-neutral/lib/Icons/ThumbUp';
import { MIcon } from '@epo/epods-react-components-neutral/src/Components/Icon';
import { Implode } from '@epo/epods-react-components-neutral/src/Components/Implode';
import { useStyletron } from '../../../../Themes';
import { Tag } from '../../../Tag';
import { ContentCardSubcomponentProps } from '../../types';

export default {
	title: 'Cards/Content Card/Variants/News',
	component: ContentCard,
};

export const _News = ({ ...args }: ContentCardSubcomponentProps) => {
	const [css] = useStyletron();
	return (
		<ContentCard {...args}>
			<ContentCardTag>News</ContentCardTag>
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
				<ContentCardInformation>
					<Implode
						separator={<MIcon icon="dot_view" size="11px" />}
						className="flex-wrap"
						listClassName="flex-wrap"
					>
						<div className="d-flex align-items-center text-nowrap h6">30.01.2023</div>
						<div className="d-flex align-items-center text-nowrap h6">
							<ThumbUp className="m-xxxs" size="16px" /> 2
						</div>
					</Implode>
					<div>by President</div>
				</ContentCardInformation>
				<ContentCardTitle>Long night of museums in Munich</ContentCardTitle>
				<ContentCardText>
					Presentation of the film ”Exploring Art at the European Patent Office” & night tours on art in the
					...
				</ContentCardText>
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
