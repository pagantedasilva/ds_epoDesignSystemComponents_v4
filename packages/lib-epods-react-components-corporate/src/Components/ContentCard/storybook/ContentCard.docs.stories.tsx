import React from 'react';
import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import { ContentCard, ContentCardButtonMenu, ContentCardContent, ContentCardFooter, ContentCardOverlay, ContentCardOverlayDivider, ContentCardOverlayText, ContentCardOverlayTitle, ContentCardInformation, ContentCardKeyPoints, ContentCardNoMedia, ContentCardTag, ContentCardTagSection, ContentCardText, ContentCardTitle } from '..';
import { Button } from '../../Button';
import { ThumbUp } from '@epo/epods-react-components-neutral/lib/Icons/ThumbUp';
import { LocationOn } from '@epo/epods-react-components-neutral/lib/Icons/LocationOn';
import { Tag } from '../../Tag';
import { DotView } from '@epo/epods-react-components-neutral/lib/Icons/DotView';
import { InsertPhotoOutline } from '@epo/epods-react-components-neutral/lib/Icons/InsertPhotoOutline';

export default {
	title: 'Information/Content Card',
	component: ContentCard,
	argTypes: {
		headerIcon: {
			description: 'Icon for the header',
			table: {
				category: 'Layout',
			},
			defaultValue: 'info',
		},
		
		header: { table: { disable: false } },
		footer: { table: { disable: false } },
		overrides: { table: { disable: false } },
	},
};

// export const _Playground = ({ ...args }: any) => {
// 	const [css] = useStyletron();
// 	return (
// 		<ContentCard {...args}>
// 			<ContentCardTag>Page</ContentCardTag>
// 			<ContentCardButtonMenu>
// 				<Button theme="secondary" iconAfter="zoom_in" aria-label="action_name" onlyIcon shape="pill"/>
// 				<Button theme="secondary" iconAfter="more_horiz" aria-label="action_name" onlyIcon shape="pill"/>
// 			</ContentCardButtonMenu>
// 			<ContentCardNoMedia />
// 				{/* <div className={css({
// 					height: '216px',
// 					display: 'flex',
// 					justifyContent: 'center',
// 					alignItems: 'center',
// 					backgroundColor: '#E9EEF1'
// 				})}>
// 					<InsertPhotoOutline color='#BABEC1' size="180px"/>
// 				</div> */}
// 			<ContentCardContent>
// 				<ContentCardInformation>
// 					<div className="d-flex align-items-center">30.01.2023 · <ThumbUp className="m-xs" size="16px"/> 2</div>
// 					<div>by President / President / President / President / President</div>
// 				</ContentCardInformation>
// 				<ContentCardTitle>Long night of museums in Munich</ContentCardTitle>
// 				<ContentCardKeyPoints>
// 					<h6 className="m-0 d-flex align-items-center flex-wrap">
// 						<div className="m-xs d-flex align-items-center text-nowrap"><LocationOn className={css({marginRight: '2px'})} size="16px"/>The Hague</div>
// 						<div className="m-xs d-flex align-items-center text-nowrap">· <LocationOn className={css({marginRight: '2px'})} size="16px"/>Munich</div>
// 						<div className="m-xs d-flex align-items-center text-nowrap">· <LocationOn className={css({marginRight: '2px'})} size="16px"/>Location 3</div>
// 					</h6>
// 				</ContentCardKeyPoints>
// 				<ContentCardText>Presentation of the film ”Exploring Art at the European Patent Office” & night tours on art in the ...</ContentCardText>
// 				<ContentCardTagSection>
// 					<Tag closeable={false}>Tag 1</Tag>
// 					<Tag closeable={false}>Tag 2</Tag>
// 					<Tag closeable={false}>Tag 3</Tag>
// 					<Tag closeable={false}>Tag 4</Tag>
// 				</ContentCardTagSection>
// 				<ContentCardFooter className={css({display: 'flex', alignItems: 'center', color: 'var(--epods--color-corporate-success-text)'})}>
// 					<DotView/>
// 					<h6 className="m-0">Registration open</h6>
// 				</ContentCardFooter>
// 			</ContentCardContent>
// 		</ContentCard>
// 	);
// };

export const _Playground = ({ ...args }: any) => {
	const [css] = useStyletron();
	return (
		<ContentCard {...args}>
			<ContentCardTag>Stories</ContentCardTag>
			<div className={css({
				height: 'var(--epods-contentcard-overlay-height)',
				display: 'flex',
				justifyContent: 'center',
				alignItems: 'center',
				backgroundColor: '#E9EEF1'
			})}>
				<InsertPhotoOutline color='#BABEC1' size="180px"/>
			</div>
			<ContentCardOverlay>
				<ContentCardOverlayTitle>In search of a better tomorrow</ContentCardOverlayTitle>
				<ContentCardOverlayDivider />
				<ContentCardOverlayText>Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.</ContentCardOverlayText>
			</ContentCardOverlay>
		</ContentCard>
	);
};