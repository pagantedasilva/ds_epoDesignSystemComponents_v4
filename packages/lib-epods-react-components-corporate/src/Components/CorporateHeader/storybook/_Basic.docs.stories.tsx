import React, { useState, useEffect, useContext, ReactNode, useMemo, createContext } from 'react';
import { action } from '@storybook/addon-actions';
import { CorporateHeader } from '..';
import { useStyletron } from '../../../Themes';
import { StorybookImageMock } from '../../CardSubcomponents/StorybookImageMock';
import { CardTitleSubcomponent } from '../../CardSubcomponents/Title';
import { ContentCard, ContentCardContent } from '../../ContentCard';
import { DropdownSelector, DropdownSelectorOption } from '../../DropdownSelector';
import { DropdownSelectorOptionObject } from '../../DropdownSelector/types';
import { CorporateHeaderNavigationItemLvl1 } from '../logics/NavigationItemLvl1';
import { CorporateHeaderNavigationItemLvl2 } from '../logics/NavigationItemLvl2';
import { CorporateHeaderNavigationItemLvl2Left } from '../logics/NavigationItemLvl2Left';
import { CorporateHeaderNavigationItemLvl2Right } from '../logics/NavigationItemLvl2Right';
import { CorporateHeaderNavigationItemLvl3 } from '../logics/NavigationItemLvl3';
import { CorporateHeaderButtonSection } from '../sections/Button';
import { CorporateHeaderHideInMenuButtons } from '../sections/Button/HideInMenu';
import { CorporateHeaderLogoSection } from '../sections/Logo';
import { CorporateHeaderTabSection } from '../sections/Tabs';
import { CorporateHeaderSearch } from '../subcomponents/Search';
import { CorporateHeaderStandardProps } from '../types';
import { XLTabLeftSection, XLTabRightSection } from './parts/XLTabSection';
import { Button } from '../../Button';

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
      <CorporateHeaderNavigationItemLvl2Left>
        <XLTabLeftSection />
      </CorporateHeaderNavigationItemLvl2Left>
      <CorporateHeaderNavigationItemLvl2Right>
        <XLTabRightSection />
      </CorporateHeaderNavigationItemLvl2Right>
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
      <CorporateHeaderNavigationItemLvl2 value="2-2 item"></CorporateHeaderNavigationItemLvl2>
    </CorporateHeaderNavigationItemLvl1>
    <CorporateHeaderNavigationItemLvl1 value="Law & practice"></CorporateHeaderNavigationItemLvl1>
  </CorporateHeaderTabSection>
);

const LanguageSelector = () => {
  const [css] = useStyletron();
  const [selectedValue, setSelectedValue] = useState<DropdownSelectorOptionObject[]>([]);

  const languageContext = useContext(LanguageContext);
  if (!languageContext) {
    throw new Error('LanguageContext is not provided');
  }

  const { language, setLanguage } = languageContext;

  useEffect(() => {
    if (language !== selectedValue?.[0]?.id) {
      const selectedLanguage: DropdownSelectorOptionObject[] = [];
      const languageObject = languages.find((languageItem) => languageItem.id === language);
      if (languageObject) {
        selectedLanguage.push({
          id: languageObject?.id,
          label: languageObject?.label,
          closedDisplayValue: languageObject?.shortLabel,
        });
      }
      setSelectedValue(selectedLanguage);
    }
  }, [language]);

  const languages = [
    {
      shortLabel: 'EN',
      id: 'en_EN',
      label: 'English',
    },
    {
      shortLabel: 'FR',
      id: 'fr_FR',
      label: 'French',
    },
    {
      shortLabel: 'DE',
      id: 'de_DE',
      label: 'German',
    },
  ];

  const onSelectHandler = (value) => {
    setSelectedValue(value);
    setLanguage(value?.[0]?.id);
  };

  return (
    <div className={css({ width: 'fit-content' })}>
      <DropdownSelector value={selectedValue} onSelect={onSelectHandler}>
        {languages.map((language) => (
          <DropdownSelectorOption key={language.id} value={language.id} closedDisplayValue={language.shortLabel}>
            {language.label}
          </DropdownSelectorOption>
        ))}
      </DropdownSelector>
    </div>
  );
};

const LanguageContext = createContext<{
  language: string;
  setLanguage: React.Dispatch<React.SetStateAction<string>>;
} | null>(null);

const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState('fr_FR');

  const value = useMemo(() => ({ language, setLanguage }), [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const _CorporateHeader = ({ ...args }: CorporateHeaderStandardProps) => {
  const [css] = useStyletron();

  return (
    <>
      <LanguageProvider>
        <CorporateHeader menuButtonLabel="Open menu" {...args}>
          <CorporateHeaderLogoSection
            title="EPO Service Name"
            logoLabel="Logo icon"
            onClick={(event) => action('logoClick')(event)}
          />
          {tabSection}
          <CorporateHeaderButtonSection>
            <CorporateHeaderHideInMenuButtons>
              <LanguageSelector />
            </CorporateHeaderHideInMenuButtons>
            <CorporateHeaderSearch
              placeholder="Search here"
              searchButtonLabel="Search button"
              onSearchEnter={(query) => action('searchInput')(query)}
            >
              <DropdownSelectorOption selected>Website</DropdownSelectorOption>
              <DropdownSelectorOption value="Menu Item 1 value" closedDisplayValue="MI 1">
                Menu Item 1
              </DropdownSelectorOption>
              <DropdownSelectorOption value="Menu Item 2 value">Menu Item 2</DropdownSelectorOption>
              <DropdownSelectorOption value="Menu Item 3 value">Menu Item 3</DropdownSelectorOption>
            </CorporateHeaderSearch>
          </CorporateHeaderButtonSection>
        </CorporateHeader>
      </LanguageProvider>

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

export const _CorporateHeaderSimple = ({ ...args }: CorporateHeaderStandardProps) => {
  const [css] = useStyletron();

  return (
    <>
      <LanguageProvider>
        <CorporateHeader menuButtonLabel="Open menu" {...args}>
          <CorporateHeaderLogoSection
            title="EPO Service Name"
            logoLabel="Logo icon"
            onClick={(event) => alert('logoClick')}
            onTitleClick={(event) => alert('titleClick')}
          />
          <CorporateHeaderButtonSection>
            <Button theme="secondary">Custom</Button>
        </CorporateHeaderButtonSection>
        </CorporateHeader>
      </LanguageProvider>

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
