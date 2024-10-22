import React, { useState } from 'react';
import { WebAppsHeader } from '..';
import { WebAppsHeaderProps } from '../types';
import { SearchButton } from '../subcomponents/SearchButton';
import { DropdownSelector, DropdownSelectorOption } from '../../DropdownSelector';
import { DropdownSelectorOptionObject } from '../../DropdownSelector/types';
import { Button } from '../../Button';

export default {
  title: 'Navigation/WebAppsHeader',
  component: WebAppsHeader,
  args: {
    story: 'prod',
  },
};

export const Playground = ({ ...args }: WebAppsHeaderProps) => {
  const [isMenuOpened, setIsMenuOpened] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<DropdownSelectorOptionObject[]>([
    {
      closedDisplayValue: 'EN',
      id: 'en_EN',
      label: 'English',
    },
  ]);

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
    setSelectedLanguage(value);
  };

  return (
    <>
      <WebAppsHeader
        {...args}
        title="Service Name"
        isMenuOpened={isMenuOpened}
        onMenuButtonClick={() => setIsMenuOpened((prevState) => !prevState)}
        onLogoClick={() => console.log('logo click')}
        onTitleClick={() => console.log('title click')}
        buttonSection={<SearchButton placeholder={'Search here'} />}
        onlyDesktopButtonSection={
          <>
            <Button onlyIcon shape="round" theme="minimal" iconBefore="person"></Button>
            <DropdownSelector value={selectedLanguage} onSelect={onSelectHandler}>
              {languages.map((language) => (
                <DropdownSelectorOption key={language.id} value={language.id} closedDisplayValue={language.shortLabel}>
                  {language.label}
                </DropdownSelectorOption>
              ))}
            </DropdownSelector>
            <Button onlyIcon shape="round" theme="minimal" iconBefore="apps"></Button>
          </>
        }
      ></WebAppsHeader>
      <div>openMenu: {isMenuOpened ? 'true' : 'false'}</div>
    </>
  );
};
