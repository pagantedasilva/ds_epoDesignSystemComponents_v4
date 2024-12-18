import React from 'react';
import { ContentCard, ContentCardContent, ContentCardTag } from '../..';
import { useStyletron } from '../../../../Themes';
import { CardInformationSubcomponent } from '../../../CardSubcomponents/Information';
import { StorybookImageMock } from '../../../CardSubcomponents/StorybookImageMock';
import { CardTextSubcomponent } from '../../../CardSubcomponents/Text';
import { CardTitleSubcomponent } from '../../../CardSubcomponents/Title';
import { CardSubcomponentProps } from '../../../CardSubcomponents/types';

export default {
  title: 'Cards/Content Card/Variants/Social Media',
  component: ContentCard,
};

export const _SocialMedia = ({ ...args }: CardSubcomponentProps) => {
  const [css] = useStyletron();

  const FacebookIcon = () => {
    return (
      <svg
        className={css({ position: 'absolute', bottom: '0', right: '6px' })}
        width="16"
        height="31"
        viewBox="0 0 16 31"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M10.3753 10.75V7.71304C10.3753 6.39673 10.6674 5.68804 12.7158 5.68804H15.25V0.625H11.3499C6.47521 0.625 4.52514 3.9663 4.52514 7.71304V10.75H0.625V15.812H4.52514V31H10.3753V15.812H14.6659L15.25 10.75H10.3753Z"
          fill="white"
        />
      </svg>
    );
  };

  const EpoLogo = () => {
    return (
      <svg width="40" height="40" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g clipPath="url(#clip0_1242_74544)">
          <rect y="0.125" width="40" height="40" rx="20" fill="white" />
          <path fillRule="evenodd" clipRule="evenodd" d="M0 40.125H40V0.125H0V40.125Z" fill="#D93317" />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M20.3985 21.8283C19.8648 23.2615 18.8699 24.5138 17.7795 25.1812C17.0149 25.6495 16.2215 25.7997 15.5458 25.6053C14.9385 25.4298 14.4896 25.0528 14.2122 24.4843C13.715 23.4664 13.8316 21.8966 14.5049 20.1807C15.4993 17.6436 17.5645 15.9706 19.2051 16.3712C19.7765 16.5108 20.2359 16.8807 20.5328 17.4427C21.0918 18.4989 21.0441 20.0964 20.3985 21.8283ZM18.7634 21.4483C19.2258 20.2154 19.3224 19.0968 19.0155 18.5266C18.9053 18.3239 18.7516 18.1985 18.5566 18.1549C17.8079 17.9835 16.7546 19.0756 16.1603 20.6407C15.7079 21.8318 15.606 22.8797 15.8881 23.4494C15.9936 23.6638 16.1497 23.8016 16.3523 23.8623C17.1004 24.0832 18.1814 23.0011 18.7634 21.4483Z"
            fill="white"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M19.2485 13.1632C19.4276 12.894 19.6597 12.7261 20.1015 12.7514C20.5438 12.7767 21.1818 13.2091 21.335 13.3246C21.653 13.5626 22.5443 14.2429 23.2064 15.8004C24.0458 17.7708 24.4817 20.7285 22.5631 24.2081C21.2537 26.582 19.4588 27.9893 17.8094 28.5471C16.4929 28.9948 15.2493 28.9807 14.3681 28.8564C13.61 28.7486 13.1063 28.5459 12.8525 28.4323C12.5173 28.2821 12.2316 28.1065 12.0272 27.9374C11.421 27.4285 11.4098 26.9525 11.6036 26.5808C11.8051 26.1968 12.1668 26.0601 12.5084 26.1066C12.7093 26.1343 12.8725 26.2021 13.0751 26.334C13.2872 26.4748 13.5552 26.6492 13.8362 26.7534C14.6827 27.0662 15.7182 27.2147 17.0913 26.7917C18.4639 26.3676 19.9512 25.0787 20.9585 23.2185C21.6024 22.0292 21.8663 20.8834 21.9788 19.8838C22.205 17.8639 21.5582 16.4036 20.9373 15.5742C20.396 14.852 19.7203 14.5728 19.5024 14.3973C18.9369 13.9449 19.1095 13.3729 19.2485 13.1632Z"
            fill="white"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M11.82 29.7358C12.0603 29.8665 12.4256 30.0444 12.9098 30.1764C13.6526 30.379 14.6669 30.4756 15.7856 30.3961C18.2602 30.2188 21.4088 28.8062 23.5035 24.9426C25.6276 21.0265 25.3237 17.2176 23.8663 14.2829C23.1441 12.8297 21.9678 11.8012 20.9086 11.1862C20.3479 10.861 19.9396 10.7202 19.4077 10.5482C18.8734 10.3756 18.6048 9.94385 18.7945 9.35832C18.9176 8.98014 19.2587 8.73156 19.7547 8.74098C19.955 8.74452 20.3184 8.81697 20.6936 8.95776C21.2262 9.15863 21.6691 9.40544 22.0768 9.65167C23.6066 10.5724 24.992 12.0833 25.8874 14.0808C27.33 17.2977 27.5126 21.5902 25.2312 25.7449C21.1078 33.2507 14.0272 32.9821 11.3694 31.6856C10.8404 31.4158 10.4787 31.1672 10.2737 30.9327C9.86255 30.4633 9.99568 30.0639 10.1518 29.7964C10.2937 29.5561 10.5205 29.4088 10.7956 29.3829C10.9229 29.3723 11.0525 29.3829 11.1885 29.4212C11.3034 29.4536 11.4242 29.5078 11.5261 29.5702C11.5726 29.5985 11.6739 29.6557 11.82 29.7358Z"
            fill="white"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M25.8435 26.8453C25.8606 26.7687 25.8906 26.6709 25.9395 26.5672C25.9755 26.4895 26.0137 26.4099 26.0709 26.3122C26.1922 26.1024 26.3148 25.8739 26.3966 25.7107C27.338 23.8481 28.4201 20.6707 28.0319 17.4297C27.6236 14.0143 26.4167 11.3576 24.2731 9.56334C24.0174 9.34951 23.7635 9.15866 23.4649 8.95778C23.3382 8.87296 23.1921 8.77223 23.0896 8.65088C22.8464 8.36637 22.7456 7.9876 23.0001 7.55876C23.3624 6.94908 23.9885 7.00504 24.8062 7.58291C25.1484 7.82502 26.0291 8.47416 26.9721 9.62755C28.1856 11.1108 29.5022 13.4788 29.9116 17.1328C30.1431 19.2016 29.8904 21.1078 29.4851 22.7283C29.0798 24.35 28.5791 25.5947 28.1361 26.4836C28.0012 26.7534 27.8575 26.9937 27.7338 27.1952C27.6195 27.3819 27.4404 27.6287 27.2372 27.7495C26.8861 27.958 26.4703 27.9203 26.1769 27.7289C25.956 27.5851 25.7386 27.3265 25.8435 26.8453Z"
            fill="white"
          />
        </g>
        <defs>
          <clipPath id="clip0_1242_74544">
            <rect y="0.125" width="40" height="40" rx="20" fill="white" />
          </clipPath>
        </defs>
      </svg>
    );
  };

  return (
    <ContentCard {...args}>
      <ContentCardTag>Social media</ContentCardTag>
      <div
        className={css({
          position: 'absolute',
          top: 'var(--epods--space-inset-m)',
          right: '0',
          width: '36px',
          height: '36px',
          backgroundColor: '#3B5998',
          borderRadius: 'var(--epods--border-radius) 0px 0px var(--epods--border-radius)',
        })}
      >
        <FacebookIcon />
      </div>
      <StorybookImageMock />
      <ContentCardContent>
        <CardInformationSubcomponent>
          <div>30.01.2023</div>
        </CardInformationSubcomponent>
        <CardTitleSubcomponent>Long night of museums in Munich</CardTitleSubcomponent>

        <CardTextSubcomponent>
          If you know of any SMEs or #startups in the field of #3Dprinting, share this playlist with them. It include
          expert advice on trends, IP rights & new economic models: bit.ly/3jEBF0W
        </CardTextSubcomponent>
        <div
          className={css({
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--epods--space-inset-m)',
            paddingTop: 'var(--epods--space-inset-s)',
          })}
        >
          <EpoLogo />
          <p
            className={css({
              fontSize: 'var(--epods--font-size-c5s)',
              lineHeight: 'var(--epods--line-height-c5s)',
            })}
          >
            EuropeanPatentOffice @EPOorg
          </p>
        </div>
      </ContentCardContent>
    </ContentCard>
  );
};
