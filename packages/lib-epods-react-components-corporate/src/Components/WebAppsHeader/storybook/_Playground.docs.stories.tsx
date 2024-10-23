import React, { useState } from 'react';
import { SearchButton, WebAppsHeader } from '..';
import { Button } from '../../Button';
import { DropdownSelector, DropdownSelectorOption } from '../../DropdownSelector';
import { DropdownSelectorOptionObject } from '../../DropdownSelector/types';
import { WebAppsHeaderProps } from '../types';

export default {
  title: 'Navigation/WebAppsHeader',
  component: WebAppsHeader,
  args: {
    story: 'prod',
  },
};

const OnlyDesktopButtonSection = () => {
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

  return (
    <>
      <Button aria-label="person button" onlyIcon shape="round" theme="minimal" iconBefore="person"></Button>
      <DropdownSelector value={selectedLanguage} onSelect={onSelectHandler}>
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

export const Playground = ({ ...args }: WebAppsHeaderProps) => {
  const [isMenuOpened, setIsMenuOpened] = useState(false);

  return (
    <>
      <WebAppsHeader
        {...args}
        title="Service Name"
        menuButtonLabel="Open / Close menu button"
        isMenuOpened={isMenuOpened}
        onMenuButtonClick={() => setIsMenuOpened((prevState) => !prevState)}
        onLogoClick={() => console.log('logo click')}
        onTitleClick={() => console.log('title click')}
        buttonSection={<SearchButton placeholder={'Search here'} searchButtonLabel="Search button" />}
        onlyDesktopButtonSection={<OnlyDesktopButtonSection />}
      ></WebAppsHeader>
      <h5>isMenuOpened: {isMenuOpened ? 'true' : 'false'}</h5>
    </>
  );
};
