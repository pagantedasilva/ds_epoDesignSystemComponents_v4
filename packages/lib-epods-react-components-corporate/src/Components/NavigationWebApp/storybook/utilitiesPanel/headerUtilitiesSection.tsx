import React, { useState } from 'react';
import { Button } from '@epo/epods-react-components/lib/Components/Button';
import { DropdownSelectorOptionObject } from '../../../DropdownSelector/types';
import { DropdownSelector, DropdownSelectorOption } from '../../../DropdownSelector';
import { useStyletron } from '../../../../Themes';

export const HeaderUtilitiesSection = (props) => {
const {languages, selectedLanguage, handleLanguageSelection} = props;
  
    const [css] = useStyletron();
  
    return (
      <>
        <Button aria-label="person button" onlyIcon shape="round" theme="minimal" iconBefore="person"></Button>
        <DropdownSelector placeholder='' value={selectedLanguage} onSelect={handleLanguageSelection} theme='navigationUtilities'>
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