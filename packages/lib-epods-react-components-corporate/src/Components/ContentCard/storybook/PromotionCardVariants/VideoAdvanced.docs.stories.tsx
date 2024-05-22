import React from 'react';
import {
	ContentCard,
	ContentCardButtonMenu,
	ContentCardContent,
	ContentCardInformation,
	ContentCardTag,
	ContentCardTagSection,
	ContentCardText,
	ContentCardTitle,
} from '../..';
import { Button } from '../../../Button';
import { InsertPhotoOutline } from '@epo/epods-react-components-neutral/lib/Icons/InsertPhotoOutline';
import { Language } from '@epo/epods-react-components-neutral/lib/Icons/Language';
import { useStyletron } from '../../../../Themes';
import { Tag } from '../../../Tag';
import { ContentCardSubcomponentProps } from '../../types';

export default {
	title: 'Cards/Promotion Card/Variants/Video Advanced',
	component: ContentCard,
};

export const _VideoAdvanced = ({ ...args }: ContentCardSubcomponentProps) => {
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
				<ContentCardInformation>
					<div className="d-flex align-items-center text-nowrap h6">
						<Language className="m-xxxs" size="16px" />
						English
					</div>
				</ContentCardInformation>
				<ContentCardTitle>Report on e-GCC meeting</ContentCardTitle>
				<ContentCardText>
					Updates on public holidays, death insurance and the education & childcare reform
				</ContentCardText>
				<ContentCardTagSection>
					<Tag className="m-0" closeable={false}>
						2023
					</Tag>
					<Tag className="m-0" closeable={false}>
						Statistics
					</Tag>
					<Tag className="m-0" closeable={false}>
						Statistics
					</Tag>
					<Tag className="m-0" closeable={false}>
						Statistics
					</Tag>
				</ContentCardTagSection>
			</ContentCardContent>
		</ContentCard>
	);
};
