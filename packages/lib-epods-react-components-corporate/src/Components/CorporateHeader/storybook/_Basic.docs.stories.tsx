import React from 'react';
import {
	CorporateHeader,
	CorporateHeaderButtonSection,
	CorporateHeaderLogoSection,
	CorporateHeaderTabSection,
} from '..';
import { CorporateHeaderSearch } from '../subcomponents/CorporateHeaderSearch';
import { CorporateHeaderLanguage } from '../subcomponents/CorporateHeaderLanguage';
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

export const _CorporateHeader = ({ ...args }: CorporateHeaderStandardProps) => {
	const [css] = useStyletron();
	return (
		<>
			<CorporateHeader {...args}>
				<CorporateHeaderLogoSection>Logo</CorporateHeaderLogoSection>
				<CorporateHeaderTabSection>Tabs</CorporateHeaderTabSection>
				<CorporateHeaderButtonSection>
					<CorporateHeaderSearch />
					<CorporateHeaderLanguage hideInMenu />
				</CorporateHeaderButtonSection>
			</CorporateHeader>

			<div className="p-l">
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
