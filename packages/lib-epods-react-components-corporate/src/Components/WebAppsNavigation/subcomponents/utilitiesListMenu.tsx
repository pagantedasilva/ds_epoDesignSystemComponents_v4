import React, { forwardRef } from 'react';
import { useStyletron } from '../../../Themes';

import { UtilitiesListItem } from '../types';
import { navTopUtilitiesStyles, navigationUtilitiesMenuButtonStyles } from '../styles';
import { Button } from '../../Button';

type UtilitiesListMenuProps = {
  isExpanded: boolean;
  navigationUtilitiesList?: UtilitiesListItem[];
  selectedUtility: string;
  setSelectedUtility: (itemName: string) => void;
};

export const NavigationUtilitiesListComponent = forwardRef<HTMLDivElement, UtilitiesListMenuProps>(
  (props: UtilitiesListMenuProps, ref) => {
    const { isExpanded, navigationUtilitiesList, selectedUtility, setSelectedUtility } = props;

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
                  shape="rounded"
                  theme="minimal-inverted"
                  onClick={() => {
                    if (item.name !== selectedUtility) {
                      setSelectedUtility(item.name);
                    } else {
                      setSelectedUtility('');
                    }
                  }}
                  iconBefore={item.icon}
                  className={css(navigationUtilitiesMenuButtonStyles(selectedUtility === item.name))}
                >
                  {item.icon === '' && item.selectedLanguageShortLabel}
                </Button>
              );
            })}
          </div>
        )}
      </>
    );
  }
);
