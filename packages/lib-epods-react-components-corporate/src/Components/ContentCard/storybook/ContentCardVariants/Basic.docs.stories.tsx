import { InsertPhotoOutline } from '@epo/epods-react-components-neutral/lib/Icons/InsertPhotoOutline';
import React from 'react';
import { ContentCard, ContentCardContent, ContentCardTag, ContentCardTagSection } from '../..';
import { useStyletron } from '../../../../Themes';
import { CardTextSubcomponent } from '../../../CardSubcomponents/Text';
import { CardTitleSubcomponent } from '../../../CardSubcomponents/Title';
import { CardSubcomponentProps } from '../../../CardSubcomponents/utils/functions';
import { Tag } from '../../../Tag';

export default {
	title: 'Cards/Content Card/Basic',
	component: ContentCard,
};

export const _Basic = ({ ...args }: CardSubcomponentProps) => {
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
				<CardTitleSubcomponent>Report on e-GCC meeting</CardTitleSubcomponent>
				<CardTextSubcomponent>
					Presentation of the film ”Exploring Art at the European Patent Office” & night tours on art in the
					...
				</CardTextSubcomponent>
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
