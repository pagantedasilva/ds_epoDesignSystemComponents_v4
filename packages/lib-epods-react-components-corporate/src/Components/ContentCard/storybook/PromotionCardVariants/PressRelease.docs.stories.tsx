import React from 'react';
import {
	ContentCard,
	ContentCardContent,
	ContentCardInformation,
	ContentCardTag,
	ContentCardText,
	ContentCardTitle,
} from '../..';
import { InsertPhotoOutline } from '@epo/epods-react-components-neutral/lib/Icons/InsertPhotoOutline';
import { useStyletron } from '../../../../Themes';
import { ContentCardSubcomponentProps } from '../../types';

export default {
	title: 'Cards/Promotion Card/Variants/Press Release',
	component: ContentCard,
};

export const _PressRelease = ({ ...args }: ContentCardSubcomponentProps) => {
	const [css] = useStyletron();
	return (
		<ContentCard {...args}>
			<ContentCardTag>Press Release</ContentCardTag>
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
					<div className="d-flex align-items-center text-nowrap h6">19.11.2023</div>
				</ContentCardInformation>
				<ContentCardTitle>EPO Annual Review 2022 reflects organisation's rapid transformation</ContentCardTitle>
				<ContentCardText>
					The EPO published its Annual Review 2022 today. The publication highlights a year of rapid
					transformatio...
				</ContentCardText>
			</ContentCardContent>
		</ContentCard>
	);
};
