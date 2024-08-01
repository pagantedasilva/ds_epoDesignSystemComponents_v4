import { StyleObject } from '../../../Themes';

export const dropdownItem = () => {
  return {
    listStyle: 'none',
    marginLeft: 'var(--epods--space-inset-s)',
    marginBottom: 'var(--epods--space-inset-xs)',
  } as StyleObject;
};

export const dropdownItemContainer = () => {
  return {
    marginTop: 'var(--epods--space-inset-s)',
    marginBottom: 'var(--epods--space-inset-s)',
  } as StyleObject;
};
