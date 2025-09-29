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
import { argTypes } from './config/argTypes';

export default {
  title: 'Navigation/Footer',
  component: Footer,
  argTypes: argTypes,
};

export const Full = ({ ...args }) => {
  const footerOptions = [
    { text: 'Sitemap', url: 'javascript:void(0)' },
    { text: 'Accesibility', url: 'javascript:void(0)' },
    { text: 'Terms of use', url: 'javascript:void(0)' },
    { text: 'Legal notice', url: 'javascript:void(0)' },
    { text: 'Security', url: 'javascript:void(0)' },
  ];

  const expandableHeading = { text: 'Services & support', url: 'javascript:void(0)' };

  const expandableHeadingOptions = [
    { text: 'FAQ', url: 'javascript:void(0)' },
    { text: 'Publications', url: 'javascript:void(0)' },
    { text: 'Procedural communications', url: 'javascript:void(0)' },
    { text: 'Suscription centre', url: 'javascript:void(0)' },
    { text: 'Official holidays', url: 'javascript:void(0)' },
    { text: 'Forums', url: 'javascript:void(0)' },
    { text: 'Glossary', url: 'javascript:void(0)' },
    { text: 'Website updates', url: 'javascript:void(0)' },
    { text: 'Availability of online services', url: 'javascript:void(0)' },
  ];

  const column2Headings = [
    { text: 'Jobs & careers', url: 'javascript:void(0)' },
    { text: 'Press centre', url: 'javascript:void(0)' },
    { text: 'Single Access Portal', url: 'javascript:void(0)' },
    { text: 'Procurement', url: 'javascript:void(0)' },
    { text: 'Boards of appeal', url: 'javascript:void(0)' },
  ];

  const soMeCombos = [
    {
      soMeIconsVariant: 'Facebook',
      profiles: [
        { name: 'European Patent Office', url: 'javascript:void(0)' },
        { name: 'EPO Jobs', url: 'javascript:void(0)' },
      ],
    },
    { soMeIconsVariant: 'Instagram', profiles: [{ name: 'EuropeanPatentOffice', url: 'javascript:void(0)' }] },
    {
      soMeIconsVariant: 'LinkedIn',
      profiles: [
        { name: 'European Patent Office', url: 'javascript:void(0)' },
        { name: 'EPO Jobs', url: 'javascript:void(0)' },
        { name: 'EPO Procurement', url: 'javascript:void(0)' },
      ],
    },
    {
      soMeIconsVariant: 'Twitter',
      profiles: [
        { name: 'EPOorg', url: 'javascript:void(0)' },
        { name: 'EPOjobs', url: 'javascript:void(0)' },
      ],
    },
    { soMeIconsVariant: 'Youtube', profiles: [{ name: 'EPO official', url: 'javascript:void(0)' }] },
  ];

  return (
    <Footer>
      <PreFooterContainer>
        <ExpandableColumn heading={expandableHeading}>
          {expandableHeadingOptions.map((option, index) => (
            <ExpandableColumnItem key={`${expandableHeading}-${index}-option`} link={option.url}>
              {option.text}
            </ExpandableColumnItem>
          ))}
        </ExpandableColumn>
        <HeadingsSecondColumn>
          {column2Headings.map((heading, index) => (
            <HeadingsSecondColumnItem key={`heading-${index}`} link={heading.url}>
              {heading.text}
            </HeadingsSecondColumnItem>
          ))}
        </HeadingsSecondColumn>
        <SoMeCombosColumn>
          {soMeCombos.map((soMeCombo, index) => (
            <SoMeCombo
              key={`soMeCombo-${index}`}
              soMeIconsVariant={soMeCombo.soMeIconsVariant}
              profiles={soMeCombo.profiles}
            />
          ))}
        </SoMeCombosColumn>
      </PreFooterContainer>

      <FooterContainer>
        {footerOptions.map((footerOption, index) => (
          <FooterContainerItem key={`footer-container-item-${index}`} link={footerOption.url}>
            {footerOption.text}
          </FooterContainerItem>
        ))}
      </FooterContainer>
    </Footer>
  );
};

export const Minimal = ({ ...args }) => {
  const { ...rest } = args;

  const footerOptions = [
    { text: 'Legal notice', url: 'javascript:void(0)' },
    { text: 'Terms of use', url: 'javascript:void(0)' },
    { text: 'Data protection and privacy', url: 'javascript:void(0)' },
    { text: 'Accesibility', url: 'javascript:void(0)' },
  ];

  return (
    <Footer>
      <FooterContainer>
        {footerOptions.map((footerOption, index) => (
          <FooterContainerItem key={`footer-container-item-${index}`} link={footerOption.url}>
            {footerOption.text}
          </FooterContainerItem>
        ))}
      </FooterContainer>
    </Footer>
  );
};
