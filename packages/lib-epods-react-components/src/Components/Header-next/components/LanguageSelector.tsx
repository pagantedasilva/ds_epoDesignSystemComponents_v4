import React from 'react';

import {Button} from '../../Button';
import {DropdownButton} from '../../Dropdown-button';
import { LanguageItemType } from '../types';

const languageItems = [
    {
        label: 'English',
        classname: 'mt-m',
        iconBefore: 'english_language',
        ariaLabel: 'english',
        shortLanguage: 'En'
    },    
    {
        label: 'Français',
        classname: 'my-m',
        iconBefore: 'french_language',
        ariaLabel: 'français',
        shortLanguage: 'Fr'
    },
    {
        label: 'Deutsch',
        classname: 'mb-m',
        iconBefore: 'deutsch_language',
        ariaLabel: 'deutsch',
        shortLanguage: 'De'
    }
];

function LanguageSelector(props: {onClickLanguageSelector?: (event: MouseEvent) => void} ) {
    const {onClickLanguageSelector, ...rest} = props;
    
    const [dropdownLabel, setDropdownLabel] = React.useState('En');

    return <DropdownButton
                theme="tertiary-phantom"
                aria-label="switch language"
                buttonClassName="h-100"
                className="h-100 d-flex align-items-center"
                style={{ width: '60px' }}
                styleListContainer={{
                    width: '300px',
                }}
                callToClose={event}
                onItemSelect={(item: any) => console.log('selected item', item)}
                nestedComponent={
                    <div className="bg px-s d-flex flex-column">
                        {languageItems.map((item: LanguageItemType) => 
                             <Button
                                    className={item.classname}
                                    theme="tertiary-phantom"
                                    iconBefore={item.iconBefore}
                                    aria-label={item.ariaLabel}
                                    onClick={(event: any) => {
                                        setDropdownLabel(item.shortLanguage);
                                        onClickLanguageSelector && onClickLanguageSelector(event);
                                    }}
                                    >
                                {item.label}
                            </Button>)
                        }
                    </div>
                }
            >
                {dropdownLabel}
            </DropdownButton>
}

export default LanguageSelector;