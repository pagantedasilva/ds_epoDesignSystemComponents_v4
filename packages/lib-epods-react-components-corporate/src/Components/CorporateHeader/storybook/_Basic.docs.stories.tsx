import React from 'react';
import {
	CorporateHeader,
	CorporateHeaderButtonSection,
	CorporateHeaderLogoSection,
	CorporateHeaderTabSection,
} from '..';
import { CorporateHeaderSearch } from '../subcomponents/CorporateHeaderSearch';
import { CorporateHeaderLanguage } from '../subcomponents/CorporateHeaderLanguage';
import CorporateHeaderNavigationItemLvl1 from '../logics/NavigationItemLvl1';
import CorporateHeaderNavigationItemLvl2 from '../logics/NavigationItemLvl2';
import CorporateHeaderNavigationItemLvl3 from '../logics/NavigationItemLvl3';
import { useStyletron } from '../../../Themes';
import { CorporateHeaderStandardProps } from '../types';
import { ContentCard, ContentCardContent } from '../../ContentCard';
import { StorybookImageMock } from '../../CardSubcomponents/StorybookImageMock';
import { CardTitleSubcomponent } from '../../CardSubcomponents/Title';

export default {
	title: 'Navigation/Corporate Header',
	component: CorporateHeader,
	argTypes: {
		overrides: { table: { disable: false } },
	},
};

const tabSection = (
	<CorporateHeaderTabSection>
		<CorporateHeaderNavigationItemLvl1 value="Searching for patents">
			<CorporateHeaderNavigationItemLvl2 value="Level 2 item">
				<CorporateHeaderNavigationItemLvl3 value="Level 3 item" />
				<CorporateHeaderNavigationItemLvl3 value="Level 3 item" />
				<CorporateHeaderNavigationItemLvl3 value="Level 3 item" />
				<CorporateHeaderNavigationItemLvl3 value="Level 3 item" />
			</CorporateHeaderNavigationItemLvl2>
			<CorporateHeaderNavigationItemLvl2 value="Level 2 item">
				<CorporateHeaderNavigationItemLvl3 value="Level 3 item" />
				<CorporateHeaderNavigationItemLvl3 value="Level 3 item" />
			</CorporateHeaderNavigationItemLvl2>
		</CorporateHeaderNavigationItemLvl1>
		<CorporateHeaderNavigationItemLvl1 value="Applying for a patent" />
	</CorporateHeaderTabSection>
);

export const _CorporateHeader = ({ ...args }: CorporateHeaderStandardProps) => {
	const [css] = useStyletron();
	return (
		<>
			<CorporateHeader {...args}>
				<CorporateHeaderLogoSection>Logo</CorporateHeaderLogoSection>
				{tabSection}
				<CorporateHeaderButtonSection>
					<CorporateHeaderSearch />
					<CorporateHeaderLanguage hideInMenu />
				</CorporateHeaderButtonSection>
			</CorporateHeader>

			<div className="p-l d-flex justify-content-between">
				<ContentCard {...args}>
					<StorybookImageMock />
					<ContentCardContent>
						<CardTitleSubcomponent>Report on e-GCC meeting</CardTitleSubcomponent>
					</ContentCardContent>
				</ContentCard>
				<ContentCard {...args}>
					<StorybookImageMock />
					<ContentCardContent>
						<CardTitleSubcomponent>Report on e-GCC meeting</CardTitleSubcomponent>
					</ContentCardContent>
				</ContentCard>
				<ContentCard {...args}>
					<StorybookImageMock />
					<ContentCardContent>
						<CardTitleSubcomponent>Report on e-GCC meeting</CardTitleSubcomponent>
					</ContentCardContent>
				</ContentCard>
				<ContentCard {...args}>
					<StorybookImageMock />
					<ContentCardContent>
						<CardTitleSubcomponent>Report on e-GCC meeting</CardTitleSubcomponent>
					</ContentCardContent>
				</ContentCard>
				<ContentCard {...args}>
					<StorybookImageMock />
					<ContentCardContent>
						<CardTitleSubcomponent>Report on e-GCC meeting</CardTitleSubcomponent>
					</ContentCardContent>
				</ContentCard>
				<ContentCard {...args}>
					<StorybookImageMock />
					<ContentCardContent>
						<CardTitleSubcomponent>Report on e-GCC meeting</CardTitleSubcomponent>
					</ContentCardContent>
				</ContentCard>
				<ContentCard {...args}>
					<StorybookImageMock />
					<ContentCardContent>
						<CardTitleSubcomponent>Report on e-GCC meeting</CardTitleSubcomponent>
					</ContentCardContent>
				</ContentCard>
			</div>
			<div className="p-l d-flex justify-content-between">
				<ContentCard {...args}>
					<StorybookImageMock />
					<ContentCardContent>
						<CardTitleSubcomponent>Report on e-GCC meeting</CardTitleSubcomponent>
					</ContentCardContent>
				</ContentCard>
				<ContentCard {...args}>
					<StorybookImageMock />
					<ContentCardContent>
						<CardTitleSubcomponent>Report on e-GCC meeting</CardTitleSubcomponent>
					</ContentCardContent>
				</ContentCard>
				<ContentCard {...args}>
					<StorybookImageMock />
					<ContentCardContent>
						<CardTitleSubcomponent>Report on e-GCC meeting</CardTitleSubcomponent>
					</ContentCardContent>
				</ContentCard>
				<ContentCard {...args}>
					<StorybookImageMock />
					<ContentCardContent>
						<CardTitleSubcomponent>Report on e-GCC meeting</CardTitleSubcomponent>
					</ContentCardContent>
				</ContentCard>
				<ContentCard {...args}>
					<StorybookImageMock />
					<ContentCardContent>
						<CardTitleSubcomponent>Report on e-GCC meeting</CardTitleSubcomponent>
					</ContentCardContent>
				</ContentCard>
				<ContentCard {...args}>
					<StorybookImageMock />
					<ContentCardContent>
						<CardTitleSubcomponent>Report on e-GCC meeting</CardTitleSubcomponent>
					</ContentCardContent>
				</ContentCard>
				<ContentCard {...args}>
					<StorybookImageMock />
					<ContentCardContent>
						<CardTitleSubcomponent>Report on e-GCC meeting</CardTitleSubcomponent>
					</ContentCardContent>
				</ContentCard>
			</div>
		</>
	);
};
