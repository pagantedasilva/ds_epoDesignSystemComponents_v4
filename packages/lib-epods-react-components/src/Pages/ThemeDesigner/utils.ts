import { type CategoryMap, type FlatVars, type DropdownVars } from './types';

const extractLabel = (value: string): string => {
  const match = value.match(/var\(--\w+--(.+)\)/);
  return match ? match[1] : value;
};

const matchesCategory = (key: string, matcher: string | string[]): boolean => {
  if (typeof matcher === 'string') {
    return key.includes(matcher);
  }

  // Array: try exact prefix first, then fallback to partial
  const exactMatch = matcher.some((prefix) => key.startsWith(prefix));
  if (exactMatch) return true;

  const partialMatch = matcher.some((word) => key.includes(word));
  return partialMatch;
};

const findCategory = (key: string, categoryMap: CategoryMap): string | null => {
  for (const [category, matcher] of Object.entries(categoryMap)) {
    if (matchesCategory(key, matcher)) {
      return category;
    }
  }
  return null;
};

export const buildVariableDropdownOptions = (
  vars: FlatVars,
  categoryMap: CategoryMap,
  isLabelExtracted: boolean = true
): DropdownVars =>
  Object.entries(vars).reduce<DropdownVars>((acc, [key, value]) => {
    const category = findCategory(key, categoryMap);

    if (!category) return acc;

    acc[category] ??= {};
    acc[category][key] = { label: isLabelExtracted ? extractLabel(value) : value, id: value };

    return acc;
  }, {});

export const buildVariablesState = (dVariables: Record<string, Array<{ id: string }>>) => {
  return Object.fromEntries(Object.entries(dVariables).map(([key, arr]) => [key, arr[0].id]));
};

export const addBeforeOptions = (color: string) => {
  return {
    marginRight: '8px',
    height: '16px',
    width: '16px',
    borderRadius: '4px',
    display: 'inline-block',
    backgroundColor: color,
    border: '1px solid var(--epods--color-border)',
  };
};
