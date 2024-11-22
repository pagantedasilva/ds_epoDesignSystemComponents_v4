import React, { useRef, useState } from 'react';
import { NavigationWebApp } from '../index';
import { navigation } from './navigation';

import { SearchButton, WebAppsHeader } from '../../WebAppsHeader';
import { argTypes } from '../../WebAppsHeader/storybook/config/argTypes';
import { WebAppsHeaderProps } from '../../WebAppsHeader/types';
import { NavigationUtilitiesMenu } from './utilities/navigationUtilitiesMenu';
import { HeaderUtilitiesSection } from './utilities/headerUtilitiesSection';
import { languages } from './utilities/languages/languages';
import { LanguageType } from './utilities/languages/types';
import { LanguageSelector } from './utilities/languages/languageSelector';
import { userActions } from './utilities/userActions/userActions';
import { UserActionType } from './utilities/userActions/types';
import { UserActionSelector } from './utilities/userActions/userActionSelector';
import { apps } from './utilities/apps/apps';
import { AppType } from './utilities/apps/types';
import { AppSelector } from './utilities/apps/appSelector';

export default {
  title: 'Navigation/NavigationWebApp',
  component: NavigationWebApp,
  argTypes: argTypes,
};

export const Layout = ({ ...args }: WebAppsHeaderProps) => {

  ///////////////////////////////////////////////////
  // STATES
  const [isMenuOpenOrExpanded, setIsMenuOpenOrExpanded] = useState<boolean>(false);
  const [isInitiallyAutomatic, setIsInitiallyAutomatic] = useState<boolean>(true);


  const [selectedUtility, setSelectedUtility] = useState<string>('');
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageType>(languages[0]);
  const [selectedUserAction, setSelectedUserAction] = useState<UserActionType>(userActions[0]);
  const [selectedApp, setSelectedApp] = useState<AppType>(userActions[0]);


  /////////////
  // FUNCTIONS
  const handleLanguageSelection = (language: LanguageType) => {
    setSelectedLanguage(language);
    // setIsExpanded(false);
  };

  const handleUserActionSelection = (userAction: UserActionType) => {
    setSelectedUserAction(userAction);
    // setIsExpanded(false);
  };

  const handleAppSelection = (app: AppType) => {
    setSelectedApp(app);
    // setIsExpanded(false);
  };

  const toggleMenuFromHeader = () => {
    setIsMenuOpenOrExpanded((prev) => !prev);
    setIsInitiallyAutomatic(false);
  };

  const toggleMenuFromSidebar = (state) => {
    console.log(state);
    setIsMenuOpenOrExpanded(state);
  };


  ///// REF
  const webAppsHeaderRef = useRef<HTMLDivElement | null>(null);


  // JSX
  return (
    <div className="vw-100 vh-100 d-flex flex-column m-n-s">
      <WebAppsHeader
        ref={webAppsHeaderRef}
        {...args}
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
      {/* Menu is {!isMenuOpen && 'NOT'} open ·&nbsp;
        Is {!isExpanded && 'NOT'} expanded ·&nbsp;
        Is {!isAutomatic && 'NOT'} automatic · &nbsp;
        Is {!isMobile && 'NOT'} mobile · &nbsp;
        Utilities Panel is {!isUtilitiesPanelOpen && 'NOT'} open · &nbsp;
      Utility: {selectedUtility} */}
      <NavigationWebApp
        webAppsHeaderRef={webAppsHeaderRef}
        isInitiallyAutomatic={isInitiallyAutomatic}
        isMenuOpenOrExpanded={isMenuOpenOrExpanded}
        setIsMenuOpenOrExpanded={setIsMenuOpenOrExpanded}
        toggleMenu={toggleMenuFromSidebar}
        navigation={navigation}
        navigationUtilitiesList={[
          { icon: 'person', label: 'User', name: 'user_utility' },
          { icon: '', label: 'Language', name: 'language_utility', selectedLanguageShortLabel: selectedLanguage.shortLabel },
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
        selectedLanguageLabel={selectedLanguage.shortLabel}
      // selectedUtility={selectedUtility}
      // resetSelectedUtility={() => setSelectedUtility('')}
      />
    </div>
  );
};
