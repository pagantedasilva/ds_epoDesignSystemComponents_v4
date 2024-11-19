import React, { useState } from 'react';
import { NavigationWebApp } from '../index';
import { navigation } from './navigation';

import { SearchButton, WebAppsHeader } from '../../WebAppsHeader';
import { argTypes } from '../../WebAppsHeader/storybook/config/argTypes';
import { WebAppsHeaderProps } from '../../WebAppsHeader/types';
import { useStyletron } from '../../../Themes';
import { SecondaryPanel } from '../secondaryPanel';
import { NavigationUtilitiesMenu } from './utilitiesPanel/navigationUtilitiesMenu';
import { HeaderUtilitiesSection } from './utilitiesPanel/headerUtilitiesSection';
// import { NavigationUtilitiesContents } from './utilities/navigationUtilitiesContents';
import { languages } from './utilitiesPanel/languages/languages';
import { LanguageType } from './utilitiesPanel/languages/types';
import { LanguageSelector } from './utilitiesPanel/languages/languageSelector';
import { userActions } from './utilitiesPanel/userActions/userActions';
import { UserActionType } from './utilitiesPanel/userActions/types';
import { UserActionSelector } from './utilitiesPanel/userActions/userActionSelector';
import { apps } from './utilitiesPanel/apps/apps';
import { AppType } from './utilitiesPanel/apps/types';
import { AppSelector } from './utilitiesPanel/apps/appSelector';

export default {
  title: 'Navigation/NavigationWebApp',
  component: NavigationWebApp,
  argTypes: argTypes,
};

export const Layout = ({ ...args }: WebAppsHeaderProps) => {

  // Habría que pasar ciertos estados al Index para que el desarrollador no tenga que estar gestionando!!!!!!!!!!!!!!!
  const [isMobile, setisMobile] = useState(window.matchMedia("(max-width: 768px)").matches);
  const [isMenuOpen, setIsMenuOpen] = useState(!isMobile);
  const [isExpanded, setIsExpanded] = useState(!isMobile);
  const [isAutomatic, setIsAutomatic] = useState(!isMobile);
  const [isUtilitiesPanelOpen, setIsUtilitiesPanelOpen] = useState(false);
  const [selectedUtility, setSelectedUtility] = useState<string>('');
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageType>(languages[0]);
  const [selectedUserAction, setSelectedUserAction] = useState<UserActionType>(userActions[0]);
  const [selectedApp, setSelectedApp] = useState<AppType>(userActions[0]);

  const handleExpander = () => {
    setisMobile(window.matchMedia("(max-width: 768px)").matches)
    if (isMobile) {
      setIsMenuOpen(!isMenuOpen);
      setIsExpanded(true);
    } else {
      setIsExpanded(!isExpanded);
      setIsAutomatic(false);
    }
  };

  const contract = () => {
    if (isAutomatic && !isMobile) {
        setIsExpanded(false);
    }
  };

  const handleUtilitySelection = (utility: string) => {
    console.log(utility);
    if (selectedUtility != utility) {
      setSelectedUtility(utility);
    } else { 
      setSelectedUtility('');
     }
  };

  const handleLanguageSelection = (language: LanguageType) => {
  console.log(language);
  setSelectedLanguage(language);
  setSelectedUtility('');
  // setIsExpanded(false);
};

const handleUserActionSelection = (userAction: UserActionType) => {
    console.log(userAction);
    setSelectedUserAction(userAction);
    setSelectedUtility('');
    // setIsExpanded(false);
  };
  
  const handleAppSelection = (app: AppType) => {
    console.log(app);
    setSelectedApp(app);
    setSelectedUtility('');
    // setIsExpanded(false);
  };

  return (
    <>
      <div className="vw-100 vh-100 d-flex flex-column m-n-s">
        <WebAppsHeader
          {...args}
          isMenuOpened={isExpanded}
          onMenuButtonClick={() => handleExpander()}
          onLogoClick={() => handleExpander()}
          onTitleClick={() => handleExpander()}
          buttonSection={<SearchButton placeholder={'Search here'} searchButtonLabel="Search button" />}
          utilitiesSection={<HeaderUtilitiesSection languages={languages} selectedLanguage={selectedLanguage} handleLanguageSelection={handleLanguageSelection} />}
        ></WebAppsHeader>
        Menu is {!isMenuOpen && 'NOT'} open ·&nbsp;
        Is {!isExpanded && 'NOT'} expanded ·&nbsp;
        Is {!isAutomatic && 'NOT'} automatic · &nbsp;
        Is {!isMobile && 'NOT'} mobile · &nbsp;
        Utilities Panel is {!isUtilitiesPanelOpen && 'NOT'} open · &nbsp;
        Utility: {selectedUtility}
        <NavigationWebApp
          isExpanded={isExpanded}
          setIsExpanded={setIsExpanded}
          isMobile={isMobile}
          isMenuOpen={isMenuOpen}
          isUtilitiesPanelOpen={isUtilitiesPanelOpen}
          setIsUtilitiesPanelOpen={setIsUtilitiesPanelOpen}
          contract={contract}
          navigation={navigation}
          navigationUtilitiesMenu={
            <NavigationUtilitiesMenu
              selectedUtility={selectedUtility}
              handleUtilitySelection={handleUtilitySelection}
              selectedLanguage={selectedLanguage}
            />
          }
          navigationUtilitiesContent={
            selectedUtility === 'user_utility' ? <UserActionSelector userActions={userActions} handleUserActionSelection={handleUserActionSelection} selectedUserAction={selectedUserAction} handleUtilitySelection={handleUtilitySelection} />
              : selectedUtility === 'language_utility' ? <LanguageSelector languages={languages} handleLanguageSelection={handleLanguageSelection} selectedLanguage={selectedLanguage} handleUtilitySelection={handleUtilitySelection} />
                : selectedUtility === 'apps_utility' ? <AppSelector apps={apps} handleAppSelection={handleAppSelection} selectedApp={selectedApp} handleUtilitySelection={handleUtilitySelection} />
                  : null
          }
          selectedUtility={selectedUtility}
          resetSelectedUtility={() => setSelectedUtility('')}
        />
      </div>
    </>
  );
};

