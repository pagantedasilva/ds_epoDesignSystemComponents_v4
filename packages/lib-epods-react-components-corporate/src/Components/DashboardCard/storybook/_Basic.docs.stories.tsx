import React from 'react';
import { InsertPhotoOutline } from '@epo/epods-react-components-neutral/lib/Icons/InsertPhotoOutline';
import { ThumbUp } from '@epo/epods-react-components-neutral/lib/Icons/ThumbUp';
import { MIcon } from '@epo/epods-react-components-neutral/src/Components/Icon';
import { Implode } from '@epo/epods-react-components-neutral/src/Components/Implode';
import { DashboardCardCarousel } from '..';
import { useStyletron } from '../../../Themes';
import { ContentCard } from '../../ContentCard';
import { DashboardCardStandardProps } from '../types';
import { CardTitleSubcomponent } from '../../CardSubcomponents/Title';
import { CardInformationSubcomponent } from '../../CardSubcomponents/Information';

export default {
	title: 'Cards/Dashboard Card',
	component: DashboardCardCarousel,
	argTypes: {
		overrides: { table: { disable: false } },
	},
};

export const _DashboardCard = ({ ...args }: DashboardCardStandardProps) => {
	const [css] = useStyletron();
	return (
		<DashboardCardCarousel {...args}>
			<ContentCard style={{ '--epods--contentcard-root-width': 'none', border: 'none' }}>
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
				<div className="pt-s">
					<CardInformationSubcomponent className="mb-xxs">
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
						Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut
						labore et dolore magna aliqua.
					</CardTitleSubcomponent>
				</div>
			</ContentCard>
			<ContentCard style={{ '--epods--contentcard-root-width': 'none', border: 'none' }}>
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
				<div className="pt-s">
					<CardInformationSubcomponent className="mb-xxs">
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
						Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut
						labore et dolore magna aliqua.
					</CardTitleSubcomponent>
				</div>
			</ContentCard>
			<ContentCard style={{ '--epods--contentcard-root-width': 'none', border: 'none' }}>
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
				<div className="pt-s">
					<CardInformationSubcomponent className="mb-xxs">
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
						Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut
						labore et dolore magna aliqua.
					</CardTitleSubcomponent>
				</div>
			</ContentCard>
		</DashboardCardCarousel>
	);
};
