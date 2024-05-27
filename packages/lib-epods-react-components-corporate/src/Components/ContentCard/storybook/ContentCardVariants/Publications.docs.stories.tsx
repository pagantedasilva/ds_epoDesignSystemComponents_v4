import { BookOpenVariant } from '@epo/epods-react-components-neutral/lib/Icons/BookOpenVariant';
import { ThumbUp } from '@epo/epods-react-components-neutral/lib/Icons/ThumbUp';
import { MIcon } from '@epo/epods-react-components-neutral/src/Components/Icon';
import { Implode } from '@epo/epods-react-components-neutral/src/Components/Implode';
import React from 'react';
import { ContentCard, ContentCardContent, ContentCardTag } from '../..';
import { useStyletron } from '../../../../Themes';
import { CardInformationSubcomponent } from '../../../CardSubcomponents/Information';
import { CardTextSubcomponent } from '../../../CardSubcomponents/Text';
import { CardTitleSubcomponent } from '../../../CardSubcomponents/Title';
import { CardSubcomponentProps } from '../../../CardSubcomponents/utils/functions';

export default {
	title: 'Cards/Content Card/Variants/Publications',
	component: ContentCard,
};

export const _Publications = ({ ...args }: CardSubcomponentProps) => {
	const [css] = useStyletron();
	return (
		<ContentCard {...args}>
			<ContentCardTag>Publications</ContentCardTag>
			<div
				className={css({
					height: '216px',
					display: 'flex',
					justifyContent: 'center',
					alignItems: 'center',
					backgroundColor: '#E9EEF1',
				})}
			>
				<div
					className={css({
						background: 'linear-gradient(#99d7c9,#007387,#000000)',
						height: '100%',
						aspectRatio: '1 / 1.41',
						display: 'flex',
						justifyContent: 'center',
						alignItems: 'center',
					})}
				>
					<BookOpenVariant color="#BABEC1" size="60px" />
				</div>
			</div>
			<ContentCardContent>
				<CardInformationSubcomponent>
					<Implode
						separator={<MIcon icon="dot_view" size="11px" />}
						className="flex-wrap"
						listClassName="flex-wrap"
					>
						<div className="d-flex align-items-center text-nowrap h6">30.01.2023</div>
						<div className="d-flex align-items-center text-nowrap h6">
							<ThumbUp className="m-xxxs" size="16px" /> 2
						</div>
					</Implode>
				</CardInformationSubcomponent>
				<CardTitleSubcomponent>Long night of museums in Munich</CardTitleSubcomponent>
				<CardTextSubcomponent>
					Presentation of the film ”Exploring Art at the European Patent Office” & night tours on art in the
					...
				</CardTextSubcomponent>
			</ContentCardContent>
		</ContentCard>
	);
};
