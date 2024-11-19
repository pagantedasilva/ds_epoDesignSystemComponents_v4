import React from 'react';
import { Button } from '@epo/epods-react-components/lib/Components/Button';
import { useStyletron } from '../../../../Themes';
import { navigationUtilitiesMenuButton } from '../../styles';


export const NavigationUtilitiesMenu = ({ selectedUtility, handleUtilitySelection, selectedLanguage }) => {

  const [css] = useStyletron();
    return (
      <>
        <Button
          aria-label="person button"
          shape="round"
          theme="minimal-inverted"
          onClick={() => {handleUtilitySelection('user_utility')}}
          iconBefore="person"
          onlyIcon
          className={css(navigationUtilitiesMenuButton(selectedUtility == 'user_utility'))}
          />
        <Button
          aria-label="language button"
          shape="round"
          theme="minimal-inverted"
          onClick={() => handleUtilitySelection('language_utility')}
          className={css(navigationUtilitiesMenuButton(selectedUtility == 'language_utility'))}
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
          className={css(navigationUtilitiesMenuButton(selectedUtility == 'apps_utility'))}
        />
      </>
    )
  }