import React from 'react';
import { Accordion, Panel, useStyletron } from '@epo/epods-react-components';
import {
  footerContainer,
  footerContent,
  footerTextStyles,
  hrStyle,
  socialMediaInfo,
  sockerContainer,
  sockerHeadingsStyles,
  sockerSoMeIconsTextStyles,
  sockerSubContent,
  sockerSuperContainer,
  sockerTextStyles,
} from './styles';
import { SocialMediaIcons } from '../SocialMediaIcons';

export type FooterProps = {
  children?: React.ReactNode;
  variant?: 'minimal' | 'full';
} & React.ComponentPropsWithRef<'div'>;

export const Footer = React.forwardRef<HTMLDivElement, FooterProps>((props, ref) => {
  const { variant = 'minimal', ...rest } = props;

  const [useCss] = useStyletron();

  const footerOptions = {
    minimal: [
      { text: 'Sitemap', link: '#' },
      { text: 'Accesibility', link: '#' },
      { text: 'Terms of use', link: '#' },
      { text: 'Legal notice', link: '#' },
      { text: 'Security', link: '#' },
      { text: 'Link 6', link: '#' },
      { text: 'Link 7', link: '#' },
    ],
    full: [
      { text: 'Legal notice', link: '#' },
      { text: 'Terms of use', link: '#' },
      { text: 'Data protection and privacy', link: '#' },
      { text: 'Accesibility', link: '#' },
    ],
  };

  const column1Options = [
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

  const column2Options = [
    { text: 'Jobs & careers', link: '#' },
    { text: 'Press centre', link: '#' },
    { text: 'Single Access Portal', link: '#' },
    { text: 'Procurement', link: '#' },
    { text: 'Boards of appeal', link: '#' },
  ];

  const column3Options = [
    { icon: 'Facebook', text: 'European Patent Office | EPO Jobs', link: '#' },
    { icon: 'Instagram', text: 'EuropeanPatentOffice', link: '#' },
    { icon: 'Linkedin', text: 'European Patent Office | EPO Jobs | EPO Procurement', link: '#' },
    { icon: 'Twitter', text: 'EPOorg | EPOjobs', link: '#' },
    { icon: 'Youtube', text: 'EPO official', link: '#' },
  ];

  return (
    <>
      <div className={useCss(sockerSuperContainer(variant))}>
        <div className={useCss(sockerContainer)}>
          <div className={useCss(sockerSubContent)}>
            <h3 className={useCss(sockerHeadingsStyles)}>Services & support</h3>
            <hr className={useCss(hrStyle)}></hr>
            {column1Options.map((option, index) => (
              <span key={index} className={useCss(sockerTextStyles)}>
                {option.text}
              </span>
            ))}
          </div>
          <div className={useCss(sockerSubContent)}>
            {column2Options.map((option, index) => (
              <>
                <h3 key={index} className={useCss(sockerHeadingsStyles)}>
                  {option.text}
                </h3>
                <hr className={useCss(hrStyle)}></hr>
              </>
            ))}
          </div>
          <div className={useCss(sockerSubContent)}>
            {column3Options.map((option, index) => (
              <div key={index} className={useCss(socialMediaInfo)}>
                <span style={{height:'40px', width: '40px'}}>
                  <SocialMediaIcons variant={option.icon} />
                </span>
                <span className={useCss(sockerSoMeIconsTextStyles)}>{option.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className={useCss(footerContainer)}>
        <div ref={ref} className={useCss(footerContent)} {...rest}>
          {footerOptions[variant].map((footerOption, index) => (
            <div key={index} className={useCss(footerTextStyles)}>
              {footerOption.text}
            </div>
          ))}
        </div>
      </div>
    </>
  );
});
