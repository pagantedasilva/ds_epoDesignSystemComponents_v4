import React from 'react';
import { Button } from '@epo/epods-react-components/lib/Components/Button';


export const NavigationUtilitiesMenu = ({ handleUtilitySelection, selectedLanguage }) => {
  
    return (
      <>
        <Button
          aria-label="person button"
          shape="round"
          theme="minimal-inverted"
          onClick={() => {console.log(); handleUtilitySelection('user_utility')}}
          iconBefore="person"
          onlyIcon
        />
        <Button
          aria-label="language button"
          shape="round"
          theme="minimal-inverted"
          onClick={() => handleUtilitySelection('language_utility')}
        >
          {selectedLanguage.shortLabel}
        </Button>
        <Button
          aria-label="apps button"
          shape="round"
          theme="minimal-inverted"
          onClick={() => handleUtilitySelection('apps_utility')}
          iconBefore="apps"
          onlyIcon
        />
      </>
    )
  }