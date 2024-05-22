import { InsertPhotoOutline } from '@epo/epods-react-components-neutral/lib/Icons/InsertPhotoOutline';
import React from 'react';
import {
	ContentCard,
	ContentCardContent,
	ContentCardTag,
	ContentCardTagSection,
	ContentCardText,
	ContentCardTitle,
} from '../..';
import { useStyletron } from '../../../../Themes';
import { Tag } from '../../../Tag';
import { ContentCardSubcomponentProps } from '../../types';

export default {
	title: 'Cards/Content Card/Basic',
	component: ContentCard,
};

export const _Basic = ({ ...args }: ContentCardSubcomponentProps) => {
	const [css] = useStyletron();
	return (
		<ContentCard {...args}>
			<ContentCardTag>Page</ContentCardTag>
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
