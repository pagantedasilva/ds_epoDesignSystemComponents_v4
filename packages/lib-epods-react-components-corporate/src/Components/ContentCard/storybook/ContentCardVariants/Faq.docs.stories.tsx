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

export default {
	title: 'Information/Content Card/Variants/FAQ',
	component: ContentCard,
};

export const _Basic = ({ ...args }: any) => {
	const [css] = useStyletron();
	return (
		<ContentCard {...args}>
			<ContentCardTag>FAQ</ContentCardTag>
			<ContentCardButtonMenu>
 				<Button theme="secondary" iconAfter="more_horiz" aria-label="action_name" onlyIcon shape="pill" size='compact'/>
 			</ContentCardButtonMenu>
			 <ContentCardNoMedia />
			<ContentCardContent>
				<ContentCardTitle>EPO Annual Review 2022 reflects organisation's rapid transformation</ContentCardTitle>
				<ContentCardText>The EPO published its Annual Review 2022 today. The publication  highlights a year of rapid transformatio...</ContentCardText>
			</ContentCardContent>
			<ContentCardTagSection className="pb-0">
				<Tag className="m-0" closeable={false}>2023</Tag>
				<Tag className="m-0" closeable={false}>Statistics</Tag>
				<Tag className="m-0" closeable={false}>Tag 3</Tag>
				<Tag className="m-0" closeable={false}>Tag 4</Tag>
			</ContentCardTagSection>
		</ContentCard>
	);
};

