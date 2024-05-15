import React from 'react';

import { Button } from '../../../Button';
import { ContentCard, ContentCardButtonMenu, ContentCardContent, ContentCardFooter, ContentCardInformation, ContentCardKeyPoints, ContentCardNoMedia, ContentCardTag, ContentCardTagSection, ContentCardText, ContentCardTitle } from '../..';


import { useStyletron } from '../../../../Themes';
import { Implode } from '@epo/epods-react-components-neutral/src/Components/Implode';
import { ThumbUp } from '@epo/epods-react-components-neutral/lib/Icons/ThumbUp';
import { LocationOn } from '@epo/epods-react-components-neutral/lib/Icons/LocationOn';
import { Tag } from '../../../Tag';
import { DotView } from '@epo/epods-react-components-neutral/lib/Icons/DotView';
import { MIcon } from '@epo/epods-react-components-neutral/src/Components/Icon';
import { InsertPhotoOutline } from '@epo/epods-react-components-neutral/lib/Icons/InsertPhotoOutline';

export default {
	title: 'Information/Content Card/Variants/Podcasts',
	component: ContentCard,
};

export const _Podcasts = ({ ...args }: any) => {
	const [css] = useStyletron();
	return (
		<ContentCard {...args}>
			<ContentCardTag>Podcasts</ContentCardTag>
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
				</ContentCardInformation>
				<ContentCardTitle>Long night of museums in Munich</ContentCardTitle>
				<ContentCardText>Innovation and IP data are prototypical “big data” troves used by organisations for informed decision making and evidence-based policy development, Dolores Modic explains in her podcast.</ContentCardText>
			</ContentCardContent>
		</ContentCard>
	);
};

