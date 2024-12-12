import React from 'react';
import { Footer, FooterContainer, FooterContainerItem } from '../..';

export const FooterMinimal = () => {
  const footerOptions = [
    { text: 'Legal notice', link: '#' },
    { text: 'Terms of use', link: '#' },
    { text: 'Data protection and privacy', link: '#' },
    { text: 'Accesibility', link: '#' },
  ];

  return (
    <Footer>
      <FooterContainer>
        {footerOptions.map((footerOption, index) => (
          <FooterContainerItem key={`footer-container-item-${index}`} link={footerOption.link}>
            {footerOption.text}
          </FooterContainerItem>
        ))}
      </FooterContainer>
    </Footer>
  );
};
