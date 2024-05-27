import { InsertPhotoOutline } from '@epo/epods-react-components-neutral/lib/Icons/InsertPhotoOutline';
import React from 'react';
import {
	ContentCard,
	ContentCardOverlay,
	ContentCardOverlayDivider,
	ContentCardOverlayText,
	ContentCardOverlayTitle,
	ContentCardTag,
} from '../..';
import { useStyletron } from '../../../../Themes';
import { CardSubcomponentProps } from '../../../CardSubcomponents/utils/functions';

export default {
	title: 'Cards/Content Card/Variants/Stories',
	component: ContentCard,
};

export const _Stories = ({ ...args }: CardSubcomponentProps) => {
	const [css] = useStyletron();
	return (
		<ContentCard {...args}>
			<ContentCardTag>Stories</ContentCardTag>
			<div
				className={css({
					height: 'var(--epods-contentcard-overlay-height)',
					display: 'flex',
					justifyContent: 'center',
					alignItems: 'center',
					backgroundColor: '#E9EEF1',
				})}
			>
				<InsertPhotoOutline color="#BABEC1" size="180px" />
			</div>
			<ContentCardOverlay>
				<ContentCardOverlayTitle>In search of a better tomorrow</ContentCardOverlayTitle>
				<ContentCardOverlayDivider />
				<ContentCardOverlayText>
					Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut
					labore et dolore magna aliquyam erat, sed diam voluptua.
				</ContentCardOverlayText>
			</ContentCardOverlay>
		</ContentCard>
	);
};
