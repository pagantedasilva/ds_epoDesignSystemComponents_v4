import React from 'react';
import { Footer } from '../index';
import { argTypes } from './config/argTypes';
import { FooterProps } from '../types';
import { FooterContainer, FooterContainerItem } from '../footerSubcomponents';
import { defaultFooterOptions } from './config/links';

export default {
  title: 'Navigation/Footer',
  component: Footer,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
};

export const Full = ({ ...args }: FooterProps) => {
  const { footerVariant, ...rest } = args;

//   return (
//     <div>
//       <Footer footerVariant={footerVariant} {...rest}>
//       <SockerDynamicContainer footerVariant={footerVariant}>
//         <SockerContainer>
//           <ExpandableColumn text={expandableHeading} options={expandableHeadingOptions} />
//           <HeadingsSecondColumn headings={column2Headings} />
//           <SoMeCombosColumn soMeCombos={column3SoMeCombos} />
//         </SockerContainer>
//       </SockerDynamicContainer>

//       <FooterContainer>
//         <div ref={ref} className={useCss(footerContent)} {...rest}>
//           {footerOptions[footerVariant].map((footerOption, index) => (
//             <div key={index} className={useCss(footerTextStyles)}>
//               {footerOption.text}
//             </div>
//           ))}
//         </div>
//       </FooterContainer>
//       </Footer>
//     </div>
//   );
// };

export const Minimal = ({ ...args }: FooterProps) => {
  const { footerVariant, ...rest } = args;

  return (
      <Footer footerVariant={footerVariant} {...rest}>
      <FooterContainer>
        
          {defaultFooterOptions['minimal'].map((footerOption, index) => (
            <FooterContainerItem key={`footer-container-item-${index}`}>
              {footerOption.text}
            </FooterContainerItem>
          ))}
      </FooterContainer>
      </Footer>
  );
};