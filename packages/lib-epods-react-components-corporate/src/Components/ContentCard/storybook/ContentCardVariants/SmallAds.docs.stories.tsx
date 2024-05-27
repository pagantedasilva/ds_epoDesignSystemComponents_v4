import { DotView } from '@epo/epods-react-components-neutral/lib/Icons/DotView';
import { InsertPhotoOutline } from '@epo/epods-react-components-neutral/lib/Icons/InsertPhotoOutline';
import { LocalOffer } from '@epo/epods-react-components-neutral/lib/Icons/LocalOffer';
import { LocationOn } from '@epo/epods-react-components-neutral/lib/Icons/LocationOn';
import { MIcon } from '@epo/epods-react-components-neutral/src/Components/Icon';
import { Implode } from '@epo/epods-react-components-neutral/src/Components/Implode';
import React from 'react';
import {
	ContentCard,
	ContentCardButtonMenu,
	ContentCardContent,
	ContentCardFooter,
	ContentCardKeyPoints,
	ContentCardTag,
} from '../..';
import { useStyletron } from '../../../../Themes';
import { Button } from '../../../Button';
import { CardInformationSubcomponent } from '../../../CardSubcomponents/Information';
import { CardTextSubcomponent } from '../../../CardSubcomponents/Text';
import { CardTitleSubcomponent } from '../../../CardSubcomponents/Title';
import { CardSubcomponentProps } from '../../../CardSubcomponents/utils/functions';

export default {
	title: 'Cards/Content Card/Variants/Small Ads',
	component: ContentCard,
};

export const _SmallAds = ({ ...args }: CardSubcomponentProps) => {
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
				<CardInformationSubcomponent>
					<div className="d-flex align-items-center text-nowrap h6">30.01.2023</div>
				</CardInformationSubcomponent>
				<CardTitleSubcomponent>Mid century modern desk, made in Denmark</CardTitleSubcomponent>
				<CardTextSubcomponent>100€ (NB)</CardTextSubcomponent>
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
