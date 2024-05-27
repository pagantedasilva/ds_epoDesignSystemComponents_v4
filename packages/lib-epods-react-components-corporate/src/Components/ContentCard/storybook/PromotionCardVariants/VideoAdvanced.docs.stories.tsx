import { InsertPhotoOutline } from '@epo/epods-react-components-neutral/lib/Icons/InsertPhotoOutline';
import { Language } from '@epo/epods-react-components-neutral/lib/Icons/Language';
import React from 'react';
import { ContentCard, ContentCardButtonMenu, ContentCardContent, ContentCardTag, ContentCardTagSection } from '../..';
import { useStyletron } from '../../../../Themes';
import { Button } from '../../../Button';
import { CardInformationSubcomponent } from '../../../CardSubcomponents/Information';
import { CardTextSubcomponent } from '../../../CardSubcomponents/Text';
import { CardTitleSubcomponent } from '../../../CardSubcomponents/Title';
import { CardSubcomponentProps } from '../../../CardSubcomponents/utils/functions';
import { Tag } from '../../../Tag';

export default {
	title: 'Cards/Promotion Card/Variants/Video Advanced',
	component: ContentCard,
};

export const _VideoAdvanced = ({ ...args }: CardSubcomponentProps) => {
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
					<div className="d-flex align-items-center text-nowrap h6">
						<Language className="m-xxxs" size="16px" />
						English
					</div>
				</CardInformationSubcomponent>
				<CardTitleSubcomponent>Report on e-GCC meeting</CardTitleSubcomponent>
				<CardTextSubcomponent>
					Updates on public holidays, death insurance and the education & childcare reform
				</CardTextSubcomponent>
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
