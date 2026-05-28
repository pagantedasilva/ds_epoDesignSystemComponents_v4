import { useStyletron } from 'styletron-react';
import React from 'react';
import { CookiesProps, CookiesLinkProps, CookiesButtonProps, CookiesCheckboxProps } from './types';
import { Button } from '../Button';
import { Link } from '../Link';
import { Checkbox } from '../Checkbox';
import {
  cookiesContainerWrapper,
  cookiesContainer,
  textSection,
  checkboxSection,
  cookiesLinksSection,
  cookiesLinkWrapper,
  cookiesLinkRow,
  buttonSection,
  cookiesButton,
} from './styles';
import { createStyledWrapper } from '../../Utilities/Components/withStyletron';

const CookiesLinkRow = createStyledWrapper({ tag: 'div', styles: cookiesLinkRow });
const CookiesLinkWrapper = createStyledWrapper({ tag: 'span', styles: cookiesLinkWrapper });

export const CookiesContainer = React.forwardRef<HTMLDivElement, CookiesProps>((props, ref) => {
  const { children } = props;
  const [css] = useStyletron();
  return (
    <div ref={ref} className={css(cookiesContainerWrapper)}>
      <div className={css(cookiesContainer)}>{children}</div>
    </div>
  );
});

export const Header = React.forwardRef<HTMLHeadingElement, CookiesProps>((props, ref) => (
  <h3 ref={ref} className="h3 display-h3" {...props}>
    {props.children}
  </h3>
));

export const TextSection = createStyledWrapper({ tag: 'div', styles: textSection });
export const CheckboxSection = createStyledWrapper({ tag: 'div', styles: checkboxSection });
export const ButtonSection = createStyledWrapper({ tag: 'div', styles: buttonSection });
export const CookiesLinksSection = createStyledWrapper({ tag: 'div', styles: cookiesLinksSection });

export const Text = React.forwardRef<HTMLParagraphElement, CookiesProps>(
  ({ children, className = '', ...rest }, ref) => (
    <p ref={ref} className={`display-small m-0 ${className}`.trim()} {...rest}>
      {children}
    </p>
  )
);

export const LinkIntroText = React.forwardRef<HTMLSpanElement, CookiesProps>(
  ({ children, className = '', ...rest }, ref) => (
    <span ref={ref} className={`display-small ${className}`.trim()} {...rest}>
      {children}
    </span>
  )
);

export const CookiesCheckbox = React.forwardRef<HTMLInputElement, CookiesCheckboxProps>((props, ref) => (
  <Checkbox ref={ref} {...props} />
));

export const CookiesLink = React.forwardRef<HTMLDivElement, CookiesLinkProps>((props, ref) => {
  const { url: linkAddress, introText, children, className } = props;

  return (
    <CookiesLinkRow ref={ref}>
      {introText ? (
        <>
          <LinkIntroText>{introText}</LinkIntroText>{' '}
        </>
      ) : null}
      <CookiesLinkWrapper>
        <Link size="small" className={className} href={linkAddress}>
          {children}
        </Link>
      </CookiesLinkWrapper>
    </CookiesLinkRow>
  );
});

export const RejectButton = React.forwardRef<HTMLDivElement, CookiesButtonProps>((props, ref) => {
  const { clickAction, children } = props;
  const [css] = useStyletron();
  return (
    <Button ref={ref} className={css(cookiesButton)} theme="secondary" onClick={clickAction}>
      {children}
    </Button>
  );
});

export const AcceptButton = React.forwardRef<HTMLDivElement, CookiesButtonProps>((props, ref) => {
  const { clickAction, children } = props;
  const [css] = useStyletron();
  return (
    <Button ref={ref} className={css(cookiesButton)} theme="secondary" onClick={clickAction}>
      {children}
    </Button>
  );
});
