import { InsertPhotoOutline } from '@epo/epods-react-components-neutral/lib/Icons/InsertPhotoOutline';
import { LocationOn } from '@epo/epods-react-components-neutral/lib/Icons/LocationOn';
import { ThumbUp } from '@epo/epods-react-components-neutral/lib/Icons/ThumbUp';
import { MIcon } from '@epo/epods-react-components-neutral/src/Components/Icon';
import { Implode } from '@epo/epods-react-components-neutral/src/Components/Implode';
import React from 'react';
import { ContentCard, ContentCardButtonMenu, ContentCardContent, ContentCardKeyPoints, ContentCardTag } from '../..';
import { useStyletron } from '../../../../Themes';
import { Button } from '../../../Button';
import { CardInformationSubcomponent } from '../../../CardSubcomponents/Information';
import { CardTextSubcomponent } from '../../../CardSubcomponents/Text';
import { CardTitleSubcomponent } from '../../../CardSubcomponents/Title';
import { CardSubcomponentProps } from '../../../CardSubcomponents/utils/functions';

export default {
	title: 'Cards/Promotion Card/Variants/Video Basic',
	component: ContentCard,
};

export const _VideoBasic = ({ ...args }: CardSubcomponentProps) => {
	const [css] = useStyletron();
	return (
		<ContentCard {...args}>
			<ContentCardTag>Video</ContentCardTag>
			<ContentCardButtonMenu>
				<Button
					theme="secondary"
					iconAfter="more_horiz"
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
					<Implode
						separator={<MIcon icon="dot_view" size="11px" />}
						className="flex-wrap"
						listClassName="flex-wrap"
					>
						<div className="d-flex align-items-center text-nowrap h6">23.01.2023</div>
						<div className="d-flex align-items-center text-nowrap h6">10:30 min</div>
						<div className="d-flex align-items-center text-nowrap h6">
							<ThumbUp className="m-xxxs" size="16px" /> 2
						</div>
					</Implode>
				</CardInformationSubcomponent>
				<CardTitleSubcomponent>
					Animated infographic with highlights of the Patent Index - the annual statistics published by the
					European Patent Office (EPO)
				</CardTitleSubcomponent>
				<ContentCardKeyPoints>
					<Implode
						separator={<MIcon icon="dot_view" size="11px" />}
						className="flex-wrap"
						listClassName="flex-wrap"
					>
						<div className="d-flex align-items-center text-nowrap h6">
							<LocationOn className="mr-xxxs" size="16px" />
							The Hague
						</div>
						<div className="d-flex align-items-center text-nowrap h6">
							<LocationOn className="mr-xxxs" size="16px" />
							Munich
						</div>
						<div className="d-flex align-items-center text-nowrap h6">
							<LocationOn className="mr-xxxs" size="16px" />
							Location 3
						</div>
					</Implode>
				</ContentCardKeyPoints>
				<CardTextSubcomponent>
					Animated infographic with highlights of the Patent Index - the annual statistics published by the
					European Patent Office (EPO)
				</CardTextSubcomponent>
			</ContentCardContent>
		</ContentCard>
	);
};
