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

export const SocialMediaIcons = React.forwardRef<HTMLSpanElement, SocialMediaIconsProps>((props, ref) => {
  const { variant = 'facebook', ...rest } = props;
  const IconComponent = iconMap[variant];


  return (
    <span ref={ref} {...rest} style={{ display: 'inline-block', width: '32px', height: '32px'}} >
      <IconComponent />
    </span>
  );
});