import React from 'react';
import {
	ContentCard,
	ContentCardContent,
	ContentCardInformation,
	ContentCardKeyPoints,
	ContentCardNoMedia,
	ContentCardTag,
	ContentCardText,
	ContentCardTitle,
} from '../..';
import { LocationOn } from '@epo/epods-react-components-neutral/lib/Icons/LocationOn';
import { MIcon } from '@epo/epods-react-components-neutral/src/Components/Icon';
import { Implode } from '@epo/epods-react-components-neutral/src/Components/Implode';
import { ContentCardSubcomponentProps } from '../../types';

export default {
	title: 'Cards/Content Card/Variants/Job Vacancies',
	component: ContentCard,
};

export const _JobVacancies = ({ ...args }: ContentCardSubcomponentProps) => {
	return (
		<ContentCard {...args}>
			<ContentCardTag>Job vacancies</ContentCardTag>
			<ContentCardNoMedia />
			<ContentCardContent>
				<ContentCardInformation>
					<div className="d-flex align-items-center text-nowrap h6">19.11.2023</div>
				</ContentCardInformation>
				<ContentCardTitle>Team Managers Patent Examination</ContentCardTitle>
				<ContentCardKeyPoints>
					<Implode
						separator={<MIcon icon="dot_view" size="11px" />}
						className="flex-wrap"
						listClassName="flex-wrap"
					>
						<div className="d-flex align-items-center text-nowrap h6">DG1</div>
						<div className="d-flex align-items-center text-nowrap h6">
							<LocationOn className="mr-xxxs" size="16px" />
							The Hague
						</div>
						<div className="d-flex align-items-center text-nowrap h6">
							<LocationOn className="mr-xxxs" size="16px" />
							Munich
						</div>
						<div className="d-flex align-items-center text-nowrap h6">Job group 6</div>
						<div className="d-flex align-items-center text-nowrap h6">Call for interest</div>
						<div className="d-flex align-items-center text-nowrap h6">Closure 04.10.2020</div>
					</Implode>
				</ContentCardKeyPoints>
				<ContentCardText>
					The EPO published its Annual Review 2022 today. The publication highlights a year of rapid
					transformatio...
				</ContentCardText>
			</ContentCardContent>
		</ContentCard>
	);
};
