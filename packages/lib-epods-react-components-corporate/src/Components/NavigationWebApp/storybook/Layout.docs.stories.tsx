import React, { useState } from 'react';
import { NavigationWebApp } from '../index';
import { Button } from '@epo/epods-react-components/lib/Components/Button';
import { languages, navigation } from './data';
import { DropdownSelectorOptionObject } from '../../DropdownSelector/types';
import { DropdownSelector, DropdownSelectorOption } from '../../DropdownSelector';
import { SearchButton, WebAppsHeader } from '../../WebAppsHeader';
import { argTypes } from '../../WebAppsHeader/storybook/config/argTypes';
import { WebAppsHeaderProps } from '../../WebAppsHeader/types';
import { useStyletron } from '../../../Themes';

export default {
  title: 'Navigation/NavigationWebApp',
  component: NavigationWebApp,
  argTypes: argTypes,
};

/////
// The utilities section exactly the same as it is in the Playground of WebApssHeaderComponent
const UtilitiesSection = () => {
  const [selectedLanguage, setSelectedLanguage] = useState<DropdownSelectorOptionObject[]>([
    {
      closedDisplayValue: 'EN',
      id: 'en_EN',
      label: 'English',
    },
  ]);

  const onSelectHandler = (value) => {
    setSelectedLanguage(value);
  };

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

  const [css] = useStyletron();

  return (
    <>
      <Button aria-label="person button" onlyIcon shape="round" theme="minimal" iconBefore="person"></Button>
      <DropdownSelector value={selectedLanguage} onSelect={onSelectHandler} theme='navigationUtilities'>
        {languages.map((language) => (
          <DropdownSelectorOption key={language.id} value={language.id} closedDisplayValue={language.shortLabel}>
            {language.label}
          </DropdownSelectorOption>
        ))}
      </DropdownSelector>
      <Button aria-label="apps button" onlyIcon shape="round" theme="minimal" iconBefore="apps"></Button>
    </>
  );
};
//
////


export const Layout = ({ ...args }: WebAppsHeaderProps) => {

  const [isExpanded, setIsExpanded] = useState(true);
  const [isAutomatic, setIsAutomatic] = useState(true);

  const handleExpander = () => {
    setIsExpanded(!isExpanded);
    setIsAutomatic(false);
  };

  const contract = () => {
    if (isAutomatic) {
      setIsExpanded(false);
    }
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
        utilitiesSection={<UtilitiesSection />}
      ></WebAppsHeader>

      <NavigationWebApp
        isExpanded={isExpanded}
        setIsExpanded={setIsExpanded}
        contract={contract}
        navigation={navigation}
        languages={languages}
      />
    </div>
    </>
  );
};
