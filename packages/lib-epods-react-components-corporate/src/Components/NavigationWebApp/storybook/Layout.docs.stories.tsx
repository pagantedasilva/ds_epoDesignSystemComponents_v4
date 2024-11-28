import React, { useRef, useState } from 'react';
import { NavigationWebApp } from '../index';
import { navigation } from './navigation';

import { SearchButton, WebAppsHeader } from '../../WebAppsHeader';
import { argTypes } from '../../WebAppsHeader/storybook/config/argTypes';
import { WebAppsHeaderProps } from '../../WebAppsHeader/types';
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
import { FooterMinimal } from '../../Footer/storybook/assets/Footer';
import { useStyletron } from '../../../Themes';

export default {
  title: 'Navigation/NavigationWebApp',
  component: NavigationWebApp,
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

  const [css] = useStyletron();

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
    console.log(state);
    setIsMenuOpenOrExpanded(state);
  };

  const webAppsHeaderRef = useRef<HTMLDivElement | null>(null);

  return (
    <div>
      <WebAppsHeader
        className={`position-sticky ${css({ top: 0, zIndex: 'var(--epods--zindex-sticky)' })}`}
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
      <div className="d-flex">
        <NavigationWebApp
          // className="position-fixed"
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
          selectedLanguageLabel={selectedLanguage.shortLabel}
        />
        <div className="w-100 h-100 m-s">
          <div className="justify-content-center rounded-lg bg-info d-flex align-center p-xl my-xl w-100">
            Test content
          </div>
          <div className="justify-content-center rounded-lg bg-info d-flex align-center p-xl my-xl w-100">
            Test content
          </div>
          <div className="justify-content-center rounded-lg bg-info d-flex align-center p-xl my-xl w-100">
            Test content
          </div>
          <div className="justify-content-center rounded-lg bg-info d-flex align-center p-xl my-xl w-100">
            Test content
          </div>
          <div className="justify-content-center rounded-lg bg-info d-flex align-center p-xl my-xl w-100">
            Test content
          </div>
          <div className="justify-content-center rounded-lg bg-info d-flex align-center p-xl my-xl w-100">
            Test content
          </div>
          <div className="justify-content-center rounded-lg bg-info d-flex align-center p-xl my-xl w-100">
            Test content
          </div>
        </div>
      </div>
      <FooterMinimal />
    </div>
  );
};
