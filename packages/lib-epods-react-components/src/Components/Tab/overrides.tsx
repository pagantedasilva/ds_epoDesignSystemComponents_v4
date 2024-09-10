import { FunctionalRenderedLink } from '../Link';
import { tabBaseStyles } from './styles';

export const overrides = () => {
  return {
    Tab: {
      style: () => {
        return {
          ...tabBaseStyles,
        };
      },
      // TODO: not working in the current BaseWeb version
      // once it is done remove styles.scss
      component: FunctionalRenderedLink,
    },
  };
};
