import React from 'react';
import { Translations as TranslationType } from '../types';
import { DropdownSelector, DropdownSelectorOption } from '../../DropdownSelector';
import { Select, Value } from '..';
import { FormControl } from '../../FormControl';

export default {
  title: 'Forms/Select/I18n',
  component: Select,
};

export const Translations = () => {
  const [value, setValue] = React.useState<Value>();

  const options = Array.from({ length: 5 }).map((_, idx) => ({ label: `Menu item ${idx + 1}`, id: idx }));

  const languages = [
    { id: 'en', label: 'English' },
    { id: 'de', label: 'German' },
  ];

  const [language, setLanguage] = React.useState('en');

  const customTranslations: TranslationType = {
    de: {
      clearIconTooltip: 'Löschen',
      placeholder: 'Bitte wählen',
    },
  };

  return (
    <div className="d-flex flex-row gap-xl ml-m mt-m align-items-center">
      <DropdownSelector
        onSelect={(option) => {
          setLanguage(option[0].id);
        }}
        value={languages.filter(({ id }) => id === language)}
        overrides={{
          Dropdown: {
            style: {
              minWidth: '240px',
            },
          },
        }}
      >
        {languages.map(({ id, label }) => (
          <DropdownSelectorOption value={id}>{label}</DropdownSelectorOption>
        ))}
      </DropdownSelector>
      <FormControl label="Label" required>
        <Select
          size="regular"
          placeholder="Please choose"
          value={value}
          options={options}
          onChange={({ value: paramValue }) => setValue(paramValue)}
          locale={language}
          customTranslations={customTranslations}
          overrides={{
            Root: {
              style: {
                width: '384px',
              },
            },
          }}
        />
      </FormControl>
    </div>
  );
};
