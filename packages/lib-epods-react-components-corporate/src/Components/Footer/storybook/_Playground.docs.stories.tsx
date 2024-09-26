import React from 'react';
import {
  ExpandableColumn,
  ExpandableColumnItems,
  FooterContainer,
  FooterContainerItem,
  HeadingsSecondColumn,
  HeadingsSecondColumnItem,
  SoMeCombosColumn,
  PreFooterContainer,
  SomeCombo,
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
  const { footerVariant, ...rest } = args;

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
    { soMeIconsVariant: 'Linkedin', text: 'European Patent Office | EPO Jobs | EPO Procurement', link: '#' },
    { soMeIconsVariant: 'Twitter', text: 'EPOorg | EPOjobs', link: '#' },
    { soMeIconsVariant: 'Youtube', text: 'EPO official', link: '#' },
  ];

  return (
    <div>
      <PreFooterContainer>
        <ExpandableColumn text={expandableHeading}>
          {expandableHeadingOptions.map((option, index) => (
            <ExpandableColumnItems key={`${expandableHeading}-${index}-option`}>{option.text}</ExpandableColumnItems>
          ))}
        </ExpandableColumn>
        <HeadingsSecondColumn>
          {column2Headings.map((heading, index) => (
            <HeadingsSecondColumnItem key={`heading-${index}`}>{heading.text}</HeadingsSecondColumnItem>
          ))}
        </HeadingsSecondColumn>
        <SoMeCombosColumn>
          {soMeCombos.map((soMeCombo, index) => (
            <SomeCombo key={`soMeCombo-${index}`}>{JSON.stringify(soMeCombo)}</SomeCombo>
          ))}
        </SoMeCombosColumn>
      </PreFooterContainer>

      <Footer>
        <FooterContainer>
          {footerOptions.map((footerOption, index) => (
            <FooterContainerItem key={`footer-container-item-${index}`}>{JSON.stringify(footerOption)}</FooterContainerItem>
          ))}
        </FooterContainer>
      </Footer>
    </div>
  );
};

export const Minimal = ({ ...args }: FooterProps) => {
  const { footerVariant, ...rest } = args;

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
          <FooterContainerItem key={`footer-container-item-${index}`}>{JSON.stringify(footerOption)}</FooterContainerItem>
        ))}
      </FooterContainer>
    </Footer>
  );
};
