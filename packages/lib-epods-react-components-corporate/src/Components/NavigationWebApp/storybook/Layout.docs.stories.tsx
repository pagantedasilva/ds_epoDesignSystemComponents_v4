import React, { useState } from 'react';
import { NavigationWebApp } from '../index';
import { navigation } from './navigation';

import { SearchButton, WebAppsHeader } from '../../WebAppsHeader';
import { argTypes } from '../../WebAppsHeader/storybook/config/argTypes';
import { WebAppsHeaderProps } from '../../WebAppsHeader/types';
import { useStyletron } from '../../../Themes';
import { SecondaryPanel } from '../secondaryPanel';
import { NavigationUtilitiesMenu } from './utilities/navigationUtilitiesMenu';
import { HeaderUtilitiesSection } from './utilities/headerUtilitiesSection';
import { NavigationUtilitiesContents } from './utilities/navigationUtilitiesContents';
import { LanguageSelector } from './utilities/languageSelector';
import { languages } from './utilities/languages';
import { AppType, LanguageType } from '../types';
import { userActions } from './utilities/userActions';
import { UserActionType } from '../types';
import { UserActionSelector } from './utilities/userActionSelector';
import { AppSelector } from './utilities/appSelector';
import { apps } from './utilities/apps';

export default {
  title: 'Navigation/NavigationWebApp',
  component: NavigationWebApp,
  argTypes: argTypes,
};

export const Layout = ({ ...args }: WebAppsHeaderProps) => {

  const [isExpanded, setIsExpanded] = useState(true);
  const [isAutomatic, setIsAutomatic] = useState(true);
  const [selectedUtility, setSelectedUtility] = useState<string>('');
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageType>(languages[0]);
  const [selectedUserAction, setSelectedUserAction] = useState<UserActionType>(userActions[0]);
  const [selectedApp, setSelectedApp] = useState<AppType>(userActions[0]);

  const handleExpander = () => {
    setIsExpanded(!isExpanded);
    setIsAutomatic(false);
  };

  const contract = () => {
    if (isAutomatic) {
      const mediaQuery = window.matchMedia("(max-width: 768px)"); // Since the initial behabiour of the primaryPanel has to be different depending on the screenwidth: Collapse on click for sesktop. Don't collapse on click in MD or SM instead.
      if (!mediaQuery.matches){
        setIsExpanded(false);
      }
    }
  };

  const handleUtilitySelection = (utility: string) => {
    setSelectedUtility(utility);
  };

  const onSelectHandler = (value) => {
    setSelectedLanguage(value);
  };
  
  const handleLanguageSelection = (language: LanguageType) => {
    setSelectedLanguage(language);
    setSelectedUtility('');
    // setIsExpanded(false);
  };

  const handleUserActionSelection = (userAction: UserActionType) => {
    setSelectedUserAction(userAction);
    setSelectedUtility('');
    // setIsExpanded(false);
  };

  const handleAppSelection = (userAction: AppType) => {
    setSelectedApp(userAction);
    setSelectedUtility('');
    // setIsExpanded(false);
  };

  return (
    <>
      <div className="vw-100 vh-100 d-flex flex-column m-n-s"> {/* Should the WebAppsHeader's margin should be removed instead using m-n-s here?*/}
        <WebAppsHeader
          {...args}
          isMenuOpened={isExpanded}
          onMenuButtonClick={() => handleExpander()}
          onLogoClick={() => handleExpander()}
          onTitleClick={() => handleExpander()}
          buttonSection={<SearchButton placeholder={'Search here'} searchButtonLabel="Search button" />}
          utilitiesSection={<HeaderUtilitiesSection languages={languages} selectedLanguage={selectedLanguage} handleLanguageSelection={handleLanguageSelection}/>}
        ></WebAppsHeader>

        <NavigationWebApp
          isExpanded={isExpanded}
          setIsExpanded={setIsExpanded}
          contract={contract}
          navigation={navigation}
          navigationUtilitiesMenu={
            <NavigationUtilitiesMenu handleUtilitySelection={handleUtilitySelection} selectedLanguage={selectedLanguage}
            />
          }
          navigationUtilitiesContent={
            selectedUtility === 'user_utility' ? <UserActionSelector userActions={userActions} handleUserActionSelection={handleUserActionSelection} selectedUserAction={selectedUserAction} />
              : selectedUtility === 'language_utility' ? <LanguageSelector languages={languages} handleLanguageSelection={handleLanguageSelection} selectedLanguage={selectedLanguage} />
                : selectedUtility === 'apps_utility' ? <AppSelector apps={apps} handleAppSelection={handleAppSelection} selectedApp={selectedApp} />
                  : null
          }
          selectedUtility={selectedUtility}
          resetSelectedUtility={() => setSelectedUtility('')}
        />
      </div>
    </>
  );
};
