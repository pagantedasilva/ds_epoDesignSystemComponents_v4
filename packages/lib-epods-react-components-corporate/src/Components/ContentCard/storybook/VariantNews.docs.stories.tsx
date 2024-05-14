import React from 'react';

import { Button } from '../../Button';
import { ContentCard, ContentCardButtonMenu, ContentCardContent, ContentCardFooter, ContentCardInformation, ContentCardKeyPoints, ContentCardNoMedia, ContentCardTag, ContentCardTagSection, ContentCardText, ContentCardTitle } from '..';


import { useStyletron } from '../../../Themes';
import { Implode } from '@epo/epods-react-components-neutral/src/Components/Implode';
import { ThumbUp } from '@epo/epods-react-components-neutral/lib/Icons/ThumbUp';
import { LocationOn } from '@epo/epods-react-components-neutral/lib/Icons/LocationOn';
import { Tag } from '../../Tag';
import { DotView } from '@epo/epods-react-components-neutral/lib/Icons/DotView';
import { MIcon } from '@epo/epods-react-components-neutral/src/Components/Icon';
import { InsertPhotoOutline } from '@epo/epods-react-components-neutral/lib/Icons/InsertPhotoOutline';

export default {
	title: 'Information/ContentCard/Variants/News',
	component: ContentCard,
};

export const _News = ({ ...args }: any) => {
	const [css] = useStyletron();
	return (
		<ContentCard {...args}>
			<ContentCardTag>News</ContentCardTag>
			<div className={css({
				height: '216px',
				display: 'flex',
				justifyContent: 'center',
				alignItems: 'center',
				backgroundColor: '#E9EEF1'
			})}>
				<InsertPhotoOutline color='#BABEC1' size="180px"/>
			</div>
			<ContentCardContent>
				<ContentCardInformation>
					<Implode separator={<MIcon icon="dot_view" size="11px" />} className="flex-wrap" listClassName="flex-wrap">
						<div className="d-flex align-items-center text-nowrap h6">30.01.2023</div>
						<div className="d-flex align-items-center text-nowrap h6"><ThumbUp className="m-xxxs" size="16px"/> 2</div>
					</Implode>
					<div>by President</div>
				</ContentCardInformation>
				<ContentCardTitle>Long night of museums in Munich</ContentCardTitle>
				<ContentCardText>Presentation of the film ”Exploring Art at the European Patent Office” & night tours on art in the ...</ContentCardText>
				<ContentCardTagSection>
					<Tag className="m-0" closeable={false}>2023</Tag>
					<Tag className="m-0" closeable={false}>Statistics</Tag>
					<Tag className="m-0" closeable={false}>Tag 3</Tag>
					<Tag className="m-0" closeable={false}>Tag 4</Tag>
				</ContentCardTagSection>
			</ContentCardContent>
		</ContentCard>
	);
};

