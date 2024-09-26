import { useStyletron } from '@epo/epods-react-components';
import React from 'react';
import {
    footerContainer,
    footerContent,
    footerTextStyles,
    hrStyle,
    sockerColumn,
    sockerContainer,
    sockerDynamicContainer,
    sockerHeadingsStyles
} from './styles';
import { FooterProps } from './types';


export const SockerDynamicContainer = React.forwardRef<HTMLDivElement, FooterProps>((props) => {
  const { footerVariant = 'minimal', children } = props;
  const [useCss] = useStyletron();
  return <div className={useCss(sockerDynamicContainer(footerVariant))}>{children}</div>;
});

export const SockerContainer = React.forwardRef<HTMLDivElement, FooterProps>((props) => {
  const { children } = props;
  const [useCss] = useStyletron();
  return <div className={useCss(sockerContainer)}>{children}</div>;
});

export const SockerColumn = React.forwardRef<HTMLDivElement, FooterProps>((props) => {
  const { children } = props;
  const [useCss] = useStyletron();
  return <div className={useCss(sockerColumn)}>{children}</div>;
});

export const Heading = React.forwardRef<HTMLDivElement, FooterProps>((props) => {
  const { children } = props;
  const [useCss] = useStyletron();
  return <h3 className={useCss(sockerHeadingsStyles)}>{children}</h3>;
});

export const Separator = React.forwardRef<HTMLDivElement, FooterProps>(() => {
  const [useCss] = useStyletron();
  return <hr className={useCss(hrStyle)} />;
});

export const SocialMediaCombo = React.forwardRef<HTMLDivElement, FooterProps>(() => {
  const [useCss] = useStyletron();
  return <hr className={useCss(hrStyle)} />;
});

export const FooterContainer = React.forwardRef<HTMLDivElement, FooterProps>((props, ref) => {
  const { children, ...rest } = props;
  const [useCss] = useStyletron();
  return (
    <div className={useCss(footerContainer)} {...rest}>
      <div ref={ref} className={useCss(footerContent)}>
        {children}
      </div>
    </div>
  );
});

export const FooterContainerItem = React.forwardRef<HTMLDivElement, FooterProps>((props, ref) => {
  const { children, ...rest } = props;
  const [useCss] = useStyletron();
  return (
    <div className={useCss(footerTextStyles)} {...rest}>
      {children}
    </div>
  );
});
