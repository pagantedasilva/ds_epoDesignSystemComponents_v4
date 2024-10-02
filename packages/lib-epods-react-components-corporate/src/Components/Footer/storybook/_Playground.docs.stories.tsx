import React from 'react';
import {
  ExpandableColumn,
  ExpandableColumnItem,
  FooterContainer,
  FooterContainerItem,
  HeadingsSecondColumn,
  HeadingsSecondColumnItem,
  SoMeCombosColumn,
  PreFooterContainer,
  SoMeCombo,
} from '../footerSubcomponents';
import { Footer } from '../index';
import { FooterProps, soMeComboType } from '../types';
import { argTypes } from './config/argTypes';

export default {
  title: 'Navigation/Footer',
  component: Footer,
  argTypes: argTypes,
};

export const Full = ({ ...args }: FooterProps) => {
  const { ...rest } = args;

  const footerOptions = [
    { text: 'Sitemap', link: '#' },
    { text: 'Accesibility', link: '#' },
    { text: 'Terms of use', link: '#' },
    { text: 'Legal notice', link: '#' },
    { text: 'Security', link: '#' },
    { text: 'Link 6', link: '#' },
    { text: 'Link 7', link: '#' },
  ];

  const expandableHeading = 'Services & support';

  const expandableHeadingOptions = [
    { text: 'FAQ', link: '#' },
    { text: 'Publications', link: '#' },
    { text: 'Procedural communications', link: '#' },
    { text: 'Suscription centre', link: '#' },
    { text: 'Official holidays', link: '#' },
    { text: 'Forums', link: '#' },
    { text: 'Glossary', link: '#' },
    { text: 'Website updates', link: '#' },
    { text: 'Availability of online services', link: '#' },
  ];

  const column2Headings = [
    { text: 'Jobs & careers', link: '#' },
    { text: 'Press centre', link: '#' },
    { text: 'Single Access Portal', link: '#' },
    { text: 'Procurement', link: '#' },
    { text: 'Boards of appeal', link: '#' },
  ];

  const soMeCombos: soMeComboType[] = [
    { soMeIconsVariant: 'Facebook', text: 'European Patent Office | EPO Jobs', link: '#' },
    { soMeIconsVariant: 'Instagram', text: 'EuropeanPatentOffice', link: '#' },
    { soMeIconsVariant: 'LinkedIn', text: 'European Patent Office | EPO Jobs | EPO Procurement', link: '#' },
    { soMeIconsVariant: 'Twitter', text: 'EPOorg | EPOjobs', link: '#' },
    { soMeIconsVariant: 'Youtube', text: 'EPO official', link: '#' },
  ];

  return (
    <Footer>
      <PreFooterContainer>
        <ExpandableColumn heading={expandableHeading}>
          {expandableHeadingOptions.map((option, index) => (
            <ExpandableColumnItem key={`${expandableHeading}-${index}-option`} link={option.link}>
              {option.text}
            </ExpandableColumnItem>
          ))}
        </ExpandableColumn>
        <HeadingsSecondColumn>
          {column2Headings.map((heading, index) => (
            <HeadingsSecondColumnItem key={`heading-${index}`} link={heading.link}>
              {heading.text}
            </HeadingsSecondColumnItem>
          ))}
        </HeadingsSecondColumn>
        <SoMeCombosColumn>
          {soMeCombos.map((soMeCombo, index) => (
            <SoMeCombo key={`soMeCombo-${index}`} soMeIconsVariant={soMeCombo.soMeIconsVariant} link={soMeCombo.link}>
              {soMeCombo.text}
            </SoMeCombo>
          ))}
        </SoMeCombosColumn>
      </PreFooterContainer>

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

export const Minimal = ({ ...args }: FooterProps) => {
  const { ...rest } = args;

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
