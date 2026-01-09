import React from 'react';
import { getMockItems } from '../helpers/mockData';
import { Filter, useFilter } from '../index';
import { Translations as TranslationType } from '../types';
import { DropdownSelector, DropdownSelectorOption } from '../../DropdownSelector';

export default {
  title: 'Forms/Filter/I18n',
  component: Filter,
};

export const Translations = () => {
  const { items, toggleItem, selectAll, resetFilter, hasSelections, toggleSubItems } = useFilter(
    getMockItems('multi-level')
  );

  const languages = [
    { id: 'en', label: 'English' },
    { id: 'de', label: 'German' },
  ];

  const [language, setLanguage] = React.useState('en');

  const customTranslations: TranslationType = {
    de: {
      filter: 'Filter',
      selectAll: 'Alle auswählen',
      resetFilter: 'Filter zurücksetzen',
      save: 'Speichern',
    },
  };

  return (
    <div className="d-flex flex-row gap-xl ml-m mt-m">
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
      <Filter
        items={items}
        type="multi-level"
        onItemSelect={({ item: { id } }) => toggleItem(id)}
        onResetFilter={resetFilter}
        onSelectAll={selectAll}
        disableActionButtons={{
          resetButton: !hasSelections,
        }}
        parentCheckboxHandler={(_, receivedItem) => toggleSubItems(receivedItem.id)}
        locale={language}
        customTranslations={customTranslations}
      />
    </div>
  );
};
