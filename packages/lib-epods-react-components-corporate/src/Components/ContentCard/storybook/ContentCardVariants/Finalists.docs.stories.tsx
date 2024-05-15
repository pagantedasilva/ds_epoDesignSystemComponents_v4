import React from 'react';
import { ContentCard, ContentCardButtonMenu, ContentCardContent, ContentCardTag, ContentCardText, ContentCardTitle } from '../..';
import { Button } from '../../../Button';
import { InsertPhotoOutline } from '@epo/epods-react-components-neutral/lib/Icons/InsertPhotoOutline';
import { useStyletron } from '../../../../Themes';

export default {
	title: 'Information/Content Card/Variants/EIA Finalists',
	component: ContentCard,
};

export const _EIAFinalists = ({ ...args }: any) => {
	const VoteIcon = () => {
		return(
			<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path d="M15 10.8334H14.4333L12.7667 12.5H14.3583L15.8333 14.1667H4.16667L5.65 12.5H7.35833L5.69167 10.8334H5L2.5 13.3334V16.6667C2.5 17.1087 2.67559 17.5327 2.98816 17.8452C3.30072 18.1578 3.72464 18.3334 4.16667 18.3334H15.8333C16.2754 18.3334 16.6993 18.1578 17.0118 17.8452C17.3244 17.5327 17.5 17.1087 17.5 16.6667V13.3334L15 10.8334ZM14.1667 6.62503L10.0417 10.75L7.08333 7.80003L11.2167 3.67503L14.1667 6.62503ZM10.6333 1.90837L5.325 7.2167C5 7.5417 5 8.0667 5.325 8.3917L9.45 12.5C9.775 12.8417 10.3 12.8417 10.625 12.5L15.925 7.2167C16.25 6.8917 16.25 6.3667 15.925 6.0417L11.8 1.9167C11.4833 1.58337 10.9583 1.58337 10.6333 1.90837Z" fill="#F6F7F8"/>
			</svg>
		)
	}

	const [css] = useStyletron();
	return (
		<ContentCard {...args}>
			<ContentCardTag>Finalist</ContentCardTag>
			<ContentCardButtonMenu>
				<Button className={css({width: '32px', padding: '0'})} theme="primary" aria-label="action_name" shape="pill" size='compact'>
					<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path d="M15 10.8334H14.4333L12.7667 12.5H14.3583L15.8333 14.1667H4.16667L5.65 12.5H7.35833L5.69167 10.8334H5L2.5 13.3334V16.6667C2.5 17.1087 2.67559 17.5327 2.98816 17.8452C3.30072 18.1578 3.72464 18.3334 4.16667 18.3334H15.8333C16.2754 18.3334 16.6993 18.1578 17.0118 17.8452C17.3244 17.5327 17.5 17.1087 17.5 16.6667V13.3334L15 10.8334ZM14.1667 6.62503L10.0417 10.75L7.08333 7.80003L11.2167 3.67503L14.1667 6.62503ZM10.6333 1.90837L5.325 7.2167C5 7.5417 5 8.0667 5.325 8.3917L9.45 12.5C9.775 12.8417 10.3 12.8417 10.625 12.5L15.925 7.2167C16.25 6.8917 16.25 6.3667 15.925 6.0417L11.8 1.9167C11.4833 1.58337 10.9583 1.58337 10.6333 1.90837Z" fill="#F6F7F8"/>
					</svg>
				</Button>
			</ContentCardButtonMenu>
			<div className={css({
				height: '216px',
				display: 'flex',
				justifyContent: 'center',
				alignItems: 'center',
				backgroundColor: '#E9EEF1'
			})}>
				<InsertPhotoOutline color='#BABEC1' size="180px"/>
			</div>
			<ContentCardContent>
				<ContentCardTitle>EPO & the world of tomorrow</ContentCardTitle>
				<ContentCardText>Updates on public holidays, death insurance and the education & childcare reform</ContentCardText>
			</ContentCardContent>
		</ContentCard>
	);
};

