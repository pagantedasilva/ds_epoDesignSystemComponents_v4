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
	title: 'Information/Content Card/Variants/Publications',
	component: ContentCard,
};

export const _Basic = ({ ...args }: any) => {
	const [css] = useStyletron();
	return (
		<ContentCard {...args}>
			<ContentCardTag>Page</ContentCardTag>
			<ContentCardButtonMenu>
				<Button theme="secondary" iconAfter="zoom_in" aria-label="action_name" onlyIcon shape="pill" size='compact'/>
				<Button theme="secondary" iconAfter="more_horiz" aria-label="action_name" onlyIcon shape="pill" size='compact'/>
			</ContentCardButtonMenu>
			<ContentCardNoMedia />
				{/* <div className={css({
					height: '216px',
					display: 'flex',
					justifyContent: 'center',
					alignItems: 'center',
					backgroundColor: '#E9EEF1'
				})}>
					<InsertPhotoOutline color='#BABEC1' size="180px"/>
				</div> */}
			<ContentCardContent>
				<ContentCardInformation>
					<Implode separator={<MIcon icon="dot_view" size="11px" />} className="flex-wrap" listClassName="flex-wrap">
						<div className="d-flex align-items-center text-nowrap h6">30.01.2023</div>
						<div className="d-flex align-items-center text-nowrap h6"><ThumbUp className="m-xxxs" size="16px"/> 2</div>
					</Implode>
					<div>by President / President / President / President / President</div>
				</ContentCardInformation>
				<ContentCardTitle>Long night of museums in Munich</ContentCardTitle>
				<ContentCardKeyPoints>
					<Implode separator={<MIcon icon="dot_view" size="11px" />} className="flex-wrap" listClassName="flex-wrap">
						<div className="d-flex align-items-center text-nowrap h6"><LocationOn className="mr-xxxs" size="16px"/>The Hague</div>
						<div className="d-flex align-items-center text-nowrap h6"><LocationOn className="mr-xxxs" size="16px"/>Munich</div>
						<div className="d-flex align-items-center text-nowrap h6"><LocationOn className="mr-xxxs" size="16px"/>Location 3</div>
					</Implode>
				</ContentCardKeyPoints>
				<ContentCardText>Presentation of the film ”Exploring Art at the European Patent Office” & night tours on art in the ...</ContentCardText>
				<ContentCardTagSection>
					<Tag className="m-0" closeable={false}>Tag 1</Tag>
					<Tag className="m-0" closeable={false}>Tag 2</Tag>
					<Tag className="m-0" closeable={false}>Tag 3</Tag>
					<Tag className="m-0" closeable={false}>Tag 4</Tag>
				</ContentCardTagSection>
				<ContentCardFooter className={css({display: 'flex', alignItems: 'center', color: 'var(--epods--color-corporate-success-text)'})}>
					<DotView/>
					<h6 className="m-0">Registration open</h6>
				</ContentCardFooter>
			</ContentCardContent>
		</ContentCard>
	);
};

