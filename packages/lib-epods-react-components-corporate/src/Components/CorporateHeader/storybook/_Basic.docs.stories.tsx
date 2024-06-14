import React from 'react';
import { CorporateHeader } from '..';
import { useStyletron } from '../../../Themes';
import { StorybookImageMock } from '../../CardSubcomponents/StorybookImageMock';
import { CardTitleSubcomponent } from '../../CardSubcomponents/Title';
import { ContentCard, ContentCardContent } from '../../ContentCard';
import CorporateHeaderNavigationItemLvl1 from '../logics/NavigationItemLvl1';
import CorporateHeaderNavigationItemLvl2 from '../logics/NavigationItemLvl2';
import CorporateHeaderNavigationItemLvl2Left from '../logics/NavigationItemLvl2Left';
import CorporateHeaderNavigationItemLvl2Right from '../logics/NavigationItemLvl2Right';
import CorporateHeaderNavigationItemLvl3 from '../logics/NavigationItemLvl3';
import { CorporateHeaderLogoSection } from '../sections/Logo';
import { CorporateHeaderTabSection } from '../sections/Tabs';
import { CorporateHeaderButtonSection } from '../sections/Button';
import { CorporateHeaderLanguage } from '../subcomponents/CorporateHeaderLanguage';
import { CorporateHeaderSearch } from '../subcomponents/CorporateHeaderSearch';
import { CorporateHeaderStandardProps } from '../types';
import CorporateHeaderHideInMenuButtons from '../sections/Button/HideInMenu';

export default {
	title: 'Navigation/Corporate Header',
	component: CorporateHeader,
	argTypes: {
		overrides: { table: { disable: false } },
	},
};

const cardData = Array(21).fill({
	title: 'Report on e-GCC meeting',
});

const renderContentCards = () =>
	cardData.map((data, index) => (
		<ContentCard key={index}>
			<StorybookImageMock />
			<ContentCardContent>
				<CardTitleSubcomponent>{data.title}</CardTitleSubcomponent>
			</ContentCardContent>
		</ContentCard>
	));

const tabSection = (
	<CorporateHeaderTabSection>
		<CorporateHeaderNavigationItemLvl1 value="Searching for patents">
			<CorporateHeaderNavigationItemLvl2Left>Test content</CorporateHeaderNavigationItemLvl2Left>
			<CorporateHeaderNavigationItemLvl2Right>More test content</CorporateHeaderNavigationItemLvl2Right>
			<CorporateHeaderNavigationItemLvl2 value="1-1 item">
				<CorporateHeaderNavigationItemLvl3 value="1-1-1 item" />
				<CorporateHeaderNavigationItemLvl3 value="1-1-2 item" />
				<CorporateHeaderNavigationItemLvl3 value="1-1-3 item" />
				<CorporateHeaderNavigationItemLvl3 value="1-1-4 item" />
			</CorporateHeaderNavigationItemLvl2>
			<CorporateHeaderNavigationItemLvl2 value="1-2 item">
				<CorporateHeaderNavigationItemLvl3 value="1-2-1 item" />
				<CorporateHeaderNavigationItemLvl3 value="1-2-2 item" />
			</CorporateHeaderNavigationItemLvl2>
		</CorporateHeaderNavigationItemLvl1>
		<CorporateHeaderNavigationItemLvl1 value="Applying for a patent">
			<CorporateHeaderNavigationItemLvl2 value="2-1 item">
				<CorporateHeaderNavigationItemLvl3 value="2-1-1 item"></CorporateHeaderNavigationItemLvl3>
				<CorporateHeaderNavigationItemLvl3 value="2-1-2 item" />
				<CorporateHeaderNavigationItemLvl3 value="2-1-3 item" />
				<CorporateHeaderNavigationItemLvl3 value="2-1-4 item" />
			</CorporateHeaderNavigationItemLvl2>
		</CorporateHeaderNavigationItemLvl1>
		<CorporateHeaderNavigationItemLvl1 value="Law & practice"></CorporateHeaderNavigationItemLvl1>
	</CorporateHeaderTabSection>
);

export const _CorporateHeader = ({ ...args }: CorporateHeaderStandardProps) => {
	const [css] = useStyletron();
	return (
		<>
			<CorporateHeader {...args}>
				<CorporateHeaderLogoSection value="EPO Service Name" />
				{tabSection}
				<CorporateHeaderButtonSection>
					<CorporateHeaderHideInMenuButtons>
						<CorporateHeaderLanguage hideInMenu />
						<CorporateHeaderLanguage hideInMenu />
						<CorporateHeaderLanguage hideInMenu />
						<CorporateHeaderLanguage hideInMenu />
						<CorporateHeaderLanguage hideInMenu />
						<CorporateHeaderLanguage hideInMenu />
					</CorporateHeaderHideInMenuButtons>
					<CorporateHeaderSearch />
					<CorporateHeaderSearch />
					<CorporateHeaderSearch />
				</CorporateHeaderButtonSection>
			</CorporateHeader>

			<div
				className={`p-l d-flex justify-content-between flex-wrap ${css({
					gap: 'var(--epods--space-inset-m)',
				})}`}
			>
				{renderContentCards()}
			</div>
		</>
	);
};
