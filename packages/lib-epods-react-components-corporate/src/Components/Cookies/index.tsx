import { useStyletron } from 'styletron-react';
import React from 'react';
import meta from '../../meta-data.json';
import { cookiesContainer, cookiesContainerWrapper } from './styles';
import { CookiesProps } from './types';

export type { CookiesProps, CookiesLinkProps, CookiesButtonProps, CookiesCheckboxProps } from './types';

export const Cookies = React.forwardRef<HTMLDivElement, CookiesProps>((props, ref) => {
  const { children, ...rest } = props;

  const [css] = useStyletron();

  return (
    <div
      className={css(cookiesContainerWrapper)}
      ref={ref}
      {...rest}
      data-epo={`epo-cookies-${meta.version}`}
      {...{ part: `epo-cookies-${meta.version}` }}
    >
      <div className={css(cookiesContainer)}>{children}</div>
    </div>
  );
});

export {
  CookiesContainer,
  TextSection,
  Header,
  Text,
  LinkIntroText,
  CheckboxSection,
  CookiesCheckbox,
  ButtonSection,
  CookiesLink,
  CookiesLinksSection,
  RejectButton,
  AcceptButton,
} from './cookiesSubcomponents';
