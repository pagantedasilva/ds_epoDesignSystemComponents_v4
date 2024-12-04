import React, { useEffect } from 'react';
import { Button } from '@epo/epods-react-components/lib/Components/Button';
import { DropdownSelector, DropdownSelectorOption } from '../../../DropdownSelector';
import { LanguageType } from './languages/languages';
import { DropdownSelectorOptionObject } from '../../../DropdownSelector/types';

export const HeaderUtilitiesSection = (props) => {
  const { languages, selectedLanguage, handleLanguageSelection } = props;

  const [dropdownSelectedLanguage, setDropdownSelectedLanguage] = React.useState<DropdownSelectorOptionObject[]>([]);

  useEffect(() => {
    const newLanguage = [
      {
        label: selectedLanguage.label,
        id: selectedLanguage.id,
        closedDisplayValue: selectedLanguage.shortLabel,
      },
    ] as DropdownSelectorOptionObject[];
    setDropdownSelectedLanguage(newLanguage);
  }, [selectedLanguage]);

  const handleOnSelect = (value) => {
    const returnValue = {
      id: value[0].id,
      label: value[0].label,
      shortLabel: value[0].closedDisplayValue,
    } as LanguageType;
    handleLanguageSelection(returnValue);
  };

  return (
    <>
      <Button aria-label="person button" shape="round" theme="minimal" iconBefore="person"></Button>
      <DropdownSelector placeholder="" value={dropdownSelectedLanguage} onSelect={handleOnSelect}>
        {languages.map((language) => (
          <DropdownSelectorOption key={language.id} value={language.id} closedDisplayValue={language.shortLabel}>
            {language.label}
          </DropdownSelectorOption>
        ))}
      </DropdownSelector>
      <Button aria-label="apps button" shape="round" theme="minimal" iconBefore="apps"></Button>
    </>
  );
};
