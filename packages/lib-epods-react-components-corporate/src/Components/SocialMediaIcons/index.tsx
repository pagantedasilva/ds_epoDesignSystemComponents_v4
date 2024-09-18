import React from 'react';
import { useStyletron } from '@epo/epods-react-components';
import {
  FacebookIcon,
  TwitterIcon,
  LinkedinIcon,
  YoutubeIcon,
  TiktokIcon,
  InstagramIcon,
} from './icons';

export type SocialMediaIconsProps = {
  variant?: 'facebook' | 'twitter' | 'linkedin' | 'youtube' | 'tiktok' | 'instagram';
} & React.ComponentPropsWithRef<'span'>;

const iconMap = {
  facebook: FacebookIcon,
  twitter: TwitterIcon,
  linkedin: LinkedinIcon,
  youtube: YoutubeIcon,
  tiktok: TiktokIcon,
  instagram: InstagramIcon,
};

const Instagram = () => {
  return (<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M32 0H0V32H32V0Z" fill="#EF0275"/>
  <path d="M10.54 3H21.46C25.62 3 29 6.38 29 10.54V21.46C29 25.6242 25.6242 29 21.46 29H10.54C6.38 29 3 25.62 3 21.46V10.54C3 6.37577 6.37577 3 10.54 3ZM10.28 5.6C7.69531 5.6 5.6 7.69531 5.6 10.28V21.72C5.6 24.307 7.693 26.4 10.28 26.4H21.72C24.3047 26.4 26.4 24.3047 26.4 21.72V10.28C26.4 7.693 24.307 5.6 21.72 5.6H10.28ZM22.825 7.55C23.7225 7.55 24.45 8.27754 24.45 9.175C24.45 10.0725 23.7225 10.8 22.825 10.8C21.9275 10.8 21.2 10.0725 21.2 9.175C21.2 8.27754 21.9275 7.55 22.825 7.55ZM16 9.5C19.5899 9.5 22.5 12.4101 22.5 16C22.5 19.5899 19.5899 22.5 16 22.5C12.4101 22.5 9.5 19.5899 9.5 16C9.5 12.4101 12.4101 9.5 16 9.5ZM16 12.1C13.8461 12.1 12.1 13.8461 12.1 16C12.1 18.1539 13.8461 19.9 16 19.9C18.1539 19.9 19.9 18.1539 19.9 16C19.9 13.8461 18.1539 12.1 16 12.1Z" fill="white"/>
  </svg>)
}

export const SocialMediaIcons = React.forwardRef<HTMLSpanElement, SocialMediaIconsProps>((props, ref) => {
  const { variant = 'facebook', ...rest } = props;
  const IconComponent = iconMap[variant];


  return (
    <span ref={ref} {...rest} style={{ display: 'inline-block', width: '32px', height: '32px'}} >
      {/* <IconComponent /> */}
      <Instagram />
    </span>
  );
});