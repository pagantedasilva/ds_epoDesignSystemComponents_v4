/**
 * Filters options based on user input. Supports flat arrays, nested arrays, and objects with arrays.
 * @param optionsData - The options to filter, can be a flat array, nested array, or an object with arrays.
 * @param searchTerm - The term to filter the options by.
 * @param getOptionLabel - A function to get the label of the option. If undefined, it falls back to the labelKey.
 * @param labelKey - The key to access the label in the option object.
 */
export const filterOptions = (
  optionsData: any,
  searchTerm: string,
  getOptionLabel: ((params: any) => string | undefined) | undefined,
  labelKey: string
): any[] => {
  const getLabel = getOptionLabel
    ? getOptionLabel
    : ({ option }: any) => option[labelKey];

  if (Array.isArray(optionsData)) {
    return optionsData.reduce((filtered: any[], option: any) => {
      if (Array.isArray(option)) {
        return filtered.concat(filterOptions(option, searchTerm, getOptionLabel, labelKey));
      } else {
        const optionLabel = getLabel({ option });
        if (
          optionLabel &&
          typeof optionLabel === 'string' &&
          !option.separator &&
          !option.disabled &&
          optionLabel.toLowerCase().includes(searchTerm.toLowerCase())
        ) {
          filtered.push(option);
        }
      }
      return filtered;
    }, []);
  } else if (typeof optionsData === 'object') {
    return Object.keys(optionsData).reduce((filtered: any[], key) => {
      const groupOptions = optionsData[key];
      if (Array.isArray(groupOptions)) {
        return filtered.concat(filterOptions(groupOptions, searchTerm, getOptionLabel, labelKey));
      }
      return filtered;
    }, []);
  }
  return [];
};
