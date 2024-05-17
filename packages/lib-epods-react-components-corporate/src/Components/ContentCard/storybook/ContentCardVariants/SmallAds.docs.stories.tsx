import React from 'react';
import {
	ContentCard,
	ContentCardButtonMenu,
	ContentCardContent,
	ContentCardFooter,
	ContentCardInformation,
	ContentCardKeyPoints,
	ContentCardTag,
	ContentCardText,
	ContentCardTitle,
} from '../..';
import { Button } from '../../../Button';
import { DotView } from '@epo/epods-react-components-neutral/lib/Icons/DotView';
import { InsertPhotoOutline } from '@epo/epods-react-components-neutral/lib/Icons/InsertPhotoOutline';
import { LocalOffer } from '@epo/epods-react-components-neutral/lib/Icons/LocalOffer';
import { LocationOn } from '@epo/epods-react-components-neutral/lib/Icons/LocationOn';
import { MIcon } from '@epo/epods-react-components-neutral/src/Components/Icon';
import { Implode } from '@epo/epods-react-components-neutral/src/Components/Implode';
import { useStyletron } from '../../../../Themes';
import { ContentCardSubcomponentProps } from '../../types';

export default {
	title: 'Cards/Content Card/Variants/Small Ads',
	component: ContentCard,
};

export const _SmallAds = ({ ...args }: ContentCardSubcomponentProps) => {
	const [css] = useStyletron();
	return (
		<ContentCard {...args}>
			<ContentCardTag>Small Ads</ContentCardTag>
			<ContentCardButtonMenu>
				<Button
					theme="secondary"
					iconAfter="play_arrow"
					aria-label="action_name"
					onlyIcon
					shape="pill"
					size="compact"
				/>
				<Button
					theme="secondary"
					iconAfter="mode_edit"
					aria-label="action_name"
					onlyIcon
					shape="pill"
					size="compact"
				/>
				<Button
					theme="secondary"
					iconAfter="delete"
					aria-label="action_name"
					onlyIcon
					shape="pill"
					size="compact"
				/>
			</ContentCardButtonMenu>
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
					<div className="d-flex align-items-center text-nowrap h6">30.01.2023</div>
				</ContentCardInformation>
				<ContentCardTitle>Mid century modern desk, made in Denmark</ContentCardTitle>
				<ContentCardText>100€ (NB)</ContentCardText>
				<ContentCardKeyPoints>
					<Implode
						separator={<MIcon icon="dot_view" size="11px" />}
						className="flex-wrap"
						listClassName="flex-wrap"
					>
						<div className="d-flex align-items-center text-nowrap h6">
							<LocationOn className="mr-xxxs" size="16px" />
							Munich
						</div>
						<div className="d-flex align-items-center text-nowrap h6">
							<LocalOffer className="mr-xxxs" size="16px" />
							Offer
						</div>
					</Implode>
				</ContentCardKeyPoints>
				<ContentCardFooter
					className={css({
						display: 'flex',
						alignItems: 'center',
						color: 'var(--epods--color-corporate-success-text)',
					})}
				>
					<DotView />
					<h6 className="m-0">Active</h6>
				</ContentCardFooter>
			</ContentCardContent>
		</ContentCard>
	);
};
