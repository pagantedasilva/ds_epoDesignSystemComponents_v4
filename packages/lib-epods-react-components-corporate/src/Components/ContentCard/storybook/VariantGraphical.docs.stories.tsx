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
	title: 'Information/ContentCard/Variants/Graphical',
	component: ContentCard,
};

export const _Graphical = ({ ...args }: any) => {
	const [css] = useStyletron();
	return (
		<ContentCard {...args}>
			<ContentCardTag>Photos</ContentCardTag>
			<ContentCardButtonMenu>
				<Button theme="secondary" iconAfter="zoom_in" aria-label="action_name" onlyIcon shape="pill" size='compact'/>
				<Button theme="secondary" iconAfter="more_horiz" aria-label="action_name" onlyIcon shape="pill" size='compact'/>
			</ContentCardButtonMenu>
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
				<ContentCardTitle>EPO & the world of tomorrow</ContentCardTitle>
			</ContentCardContent>
		</ContentCard>
	);
};

