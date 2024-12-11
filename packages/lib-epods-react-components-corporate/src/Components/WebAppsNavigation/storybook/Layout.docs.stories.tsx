import React, { useEffect, useRef, useState } from 'react';
import { WebAppsNavigation } from '../index';
import { navigation } from './navigation';

import { SearchButton, WebAppsHeader } from '../../WebAppsHeader';
import { WebAppsHeaderProps } from '../../WebAppsHeader/types';
import { HeaderUtilitiesSection } from './utilities/headerUtilitiesSection';
import { languages } from './utilities/languages/languages';
import { LanguageSelector } from './utilities/languages/languageSelector';
import { userActions } from './utilities/userActions/userActions';
import { UserActionSelector } from './utilities/userActions/userActionSelector';
import { apps } from './utilities/apps/apps';
import { AppSelector } from './utilities/apps/appSelector';
import { FooterMinimal } from '../../Footer/storybook/assets/Footer';
import { useStyletron } from '../../../Themes';
import { argTypes } from './config/argTypes';
import { LanguageType } from './utilities/languages/types';
import { UserActionType } from './utilities/userActions/types';
import { AppType } from './utilities/apps/types';

export default {
  title: 'Navigation/WebAppsNavigation',
  component: WebAppsNavigation,
  argTypes: argTypes,
  parameters: {
    layout: 'fullscreen',
  },
};

export const Layout = ({ ...args }: WebAppsHeaderProps) => {
  const [isMenuOpenOrExpanded, setIsMenuOpenOrExpanded] = useState<boolean>(false);
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageType>(languages[0]);
  const [selectedUserAction, setSelectedUserAction] = useState<UserActionType>(userActions[0]);
  const [selectedApp, setSelectedApp] = useState<AppType>(userActions[0]);

  const { isInitiallyCollapsed, isMenuOpenOrExpanded: isArgsOpenOrExpanded } = args;
  const [css] = useStyletron();

  useEffect(() => {
    setIsMenuOpenOrExpanded(isArgsOpenOrExpanded);
  }, [isArgsOpenOrExpanded]);

  const handleLanguageSelection = (language: LanguageType) => {
    setSelectedLanguage(language);
  };

  const handleUserActionSelection = (userAction: UserActionType) => {
    setSelectedUserAction(userAction);
  };

  const handleAppSelection = (app: AppType) => {
    setSelectedApp(app);
  };

  const toggleMenuFromHeader = () => {
    setIsMenuOpenOrExpanded((prev) => !prev);
  };

  const toggleMenuFromSidebar = (state) => {
    setIsMenuOpenOrExpanded(state);
  };

  const webAppsHeaderRef = useRef<HTMLDivElement | null>(null);

  return (
    <div>
      <WebAppsHeader
        className={`position-sticky ${css({ top: 0, zIndex: 'var(--epods--zindex-sticky)' })}`}
        ref={webAppsHeaderRef}
        isMenuOpened={isMenuOpenOrExpanded}
        onMenuButtonClick={toggleMenuFromHeader}
        buttonSection={<SearchButton placeholder={'Search here'} searchButtonLabel="Search button" />}
        utilitiesSection={
          <HeaderUtilitiesSection
            languages={languages}
            selectedLanguage={selectedLanguage}
            handleLanguageSelection={handleLanguageSelection}
          />
        }
      ></WebAppsHeader>
      <div className="d-flex">
        <WebAppsNavigation
          backButtonText="Back"
          webAppsHeaderRef={webAppsHeaderRef}
          isMenuOpenOrExpanded={isMenuOpenOrExpanded}
          toggleMenu={toggleMenuFromSidebar}
          navigation={navigation}
          navigationUtilitiesList={[
            { icon: 'person', label: 'User', name: 'user_utility' },
            {
              icon: '',
              label: 'Language',
              name: 'language_utility',
              selectedLanguageShortLabel: selectedLanguage.shortLabel,
            },
            { icon: 'apps', label: 'Apps', name: 'apps_utility' },
          ]}
          navigationUtilitiesContent={[
            {
              utilityName: 'user_utility',
              utilityContent: () => (
                <UserActionSelector
                  userActions={userActions}
                  handleUserActionSelection={handleUserActionSelection}
                  selectedUserAction={selectedUserAction}
                />
              ),
            },
            {
              utilityName: 'language_utility',
              utilityContent: () => (
                <LanguageSelector
                  languages={languages}
                  handleLanguageSelection={handleLanguageSelection}
                  selectedLanguage={selectedLanguage}
                />
              ),
            },
            {
              utilityName: 'apps_utility',
              utilityContent: () => (
                <AppSelector apps={apps} handleAppSelection={handleAppSelection} selectedApp={selectedApp} />
              ),
            },
          ]}
          isInitiallyCollapsed={isInitiallyCollapsed}
        />
        <div className="w-100 h-100 m-s d-flex flex-column" style={{ gap: '16px' }}>
          <div className="justify-content-center rounded-lg bg-info d-flex align-center p-xl w-100">Test content</div>
          <div className="justify-content-center rounded-lg bg-info d-flex align-center p-xl w-100">Test content</div>
          <div className="justify-content-center rounded-lg bg-info d-flex align-center p-xl w-100">Test content</div>
          <div className="justify-content-center rounded-lg bg-info d-flex align-center p-xl w-100">Test content</div>
          <div className="justify-content-center rounded-lg bg-info d-flex align-center p-xl w-100">Test content</div>
          <div className="justify-content-center rounded-lg bg-info d-flex align-center p-xl w-100">Test content</div>
          <div className="justify-content-center rounded-lg bg-info d-flex align-center p-xl w-100">Test content</div>
        </div>
      </div>
      <FooterMinimal />
    </div>
  );
};
