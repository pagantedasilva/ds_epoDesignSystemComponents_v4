import { cleanup, render } from '@testing-library/react';
import React, { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';

import { axe, toHaveNoViolations } from 'jest-axe';

import { useStyletron } from '@epo/epods-react-components/src/Themes';
import { CardTitleSubcomponent } from 'src/Components/CardSubcomponents/Title';
import { DropdownSelectorOptionObject } from 'src/Components/DropdownSelector/types';
import { CorporateHeader } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { ContentCard, ContentCardContent } from '../../ContentCard/index';
import { DropdownSelector, DropdownSelectorOption } from '../../DropdownSelector/index';
import { CorporateHeaderNavigationItemLvl1 } from '../logics/NavigationItemLvl1/index';
import { CorporateHeaderNavigationItemLvl2 } from '../logics/NavigationItemLvl2/index';
import { CorporateHeaderNavigationItemLvl2Left } from '../logics/NavigationItemLvl2Left/index';
import { CorporateHeaderNavigationItemLvl2Right } from '../logics/NavigationItemLvl2Right/index';
import { CorporateHeaderNavigationItemLvl3 } from '../logics/NavigationItemLvl3/index';
import { CorporateHeaderHideInMenuButtons } from '../sections/Button/HideInMenu';
import { CorporateHeaderButtonSection } from '../sections/Button/index';
import { CorporateHeaderLogoSection } from '../sections/Logo/index';
import { CorporateHeaderTabSection } from '../sections/Tabs/index';
import { XLTabLeftSection, XLTabRightSection } from '../storybook/parts/XLTabSection';
import { CorporateHeaderSearch } from '../subcomponents/Search/index';

describe('CorporateHeader component', () => {
  const CorporateHeaderWithThemeDefault = wrappedWithTheme(<CorporateHeader data-testid="epo-corporateheader" />);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<CorporateHeaderWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  const cardData = Array(21).fill({
    title: 'Report on e-GCC meeting',
  });

  const renderContentCards = () =>
    cardData.map((data, index) => (
      <ContentCard key={index}>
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

  test('is rendered', () => {
    const { getByTestId } = render(
      <>
        <LanguageProvider>
          <CorporateHeader data-testid="epo-corporateheader-test" menuButtonLabel="Open menu">
            <CorporateHeaderLogoSection title="EPO Service Name" logoLabel="Logo icon" />
            {tabSection}
            <CorporateHeaderButtonSection>
              <CorporateHeaderHideInMenuButtons>
                <LanguageSelector />
              </CorporateHeaderHideInMenuButtons>
              <CorporateHeaderSearch placeholder="Search here" searchButtonLabel="Search button">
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

        <div className="p-l d-flex justify-content-between flex-wrap" style={{ gap: 'var(--epods--space-inset-m)' }}>
          {renderContentCards()}
        </div>
      </>
    );

    expect(getByTestId('epo-corporateheader-test')).toMatchSnapshot();
  });
});
