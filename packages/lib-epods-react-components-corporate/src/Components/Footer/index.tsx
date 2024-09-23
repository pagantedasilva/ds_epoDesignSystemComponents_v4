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
import { column1Options, column2Options, column3Options, footerOptions } from './links';

export type FooterProps = {
  children?: React.ReactNode;
  variant?: 'minimal' | 'full';
} & React.ComponentPropsWithRef<'div'>;

export const Footer = React.forwardRef<HTMLDivElement, FooterProps>((props, ref) => {
  const { variant = 'minimal', ...rest } = props;

  const [useCss] = useStyletron();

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
