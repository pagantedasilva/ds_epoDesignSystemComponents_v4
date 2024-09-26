import { useStyletron } from '@epo/epods-react-components';
import React from 'react';
import {
  FooterContainer,
  PreFooterContainer
} from './footerSubcomponents';

import {
  footerContent,
  footerTextStyles
} from './styles';
import { FooterProps } from './types';

export const Footer = React.forwardRef<HTMLDivElement, FooterProps>((props, ref) => {
  const {
    footerVariant = 'minimal',
    // footerOptions = [{ text: 'Sitemap', link: '#' },],
    children,
    ...rest
  } = props;
  const [useCss] = useStyletron();

  return (
    <>
      {/* <PreFooterContainer footerVariant={footerVariant}/>
      <FooterContainer>
        <div ref={ref} className={useCss(footerContent)} {...rest}>
          {footerOptions.map((footerOption, index) => (
            <div key={index} className={useCss(footerTextStyles)}>
              {footerOption.text}
            </div>
          ))}
        </div>
      </FooterContainer> */}
      {children}
    </>
  );
});
