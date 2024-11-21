import React, { forwardRef } from 'react';
import { useStyletron } from '../../Themes';

import { UtilitiesListItem } from './types';
import {
  navTopUtilitiesStyles,
  navigationUtilitiesMenuButton,
} from './styles';
import { Button } from '../Button';

type UtilitiesListMenuProps = {
  selectedLanguageLabel: string;
  isExpanded: boolean;
  navigationUtilitiesList?: UtilitiesListItem[];
  selectedUtility: string;
  setSelectedUtility: (itemName: string) => void;
}

export const NavigationUtilitiesListComponent = forwardRef<HTMLDivElement, UtilitiesListMenuProps>((props: UtilitiesListMenuProps, ref) => {

  const { selectedLanguageLabel, isExpanded, navigationUtilitiesList, selectedUtility, setSelectedUtility } = props;

  const [css] = useStyletron();

  return (
    <>
      {isExpanded && (
        <div className={css(navTopUtilitiesStyles)} ref={ref}>
          {navigationUtilitiesList?.map((item) => {
            return (
              <Button
                key={`utilities_list_button_${item.name}`}
                aria-label={`${item.label} button`}
                shape="round"
                theme="minimal-inverted"
                onClick={() => {
                  setSelectedUtility(item.name);
                }}
                iconBefore={item.icon}
                className={css(navigationUtilitiesMenuButton(selectedUtility === item.name))}
              >
              {item.icon === '' && (selectedLanguageLabel || 'EN')}
              </Button>
            );
          })}
        </div>
      )}
    </>
  )
})
