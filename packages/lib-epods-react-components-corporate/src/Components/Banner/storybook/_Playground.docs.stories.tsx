import React from 'react';
import { Banner } from '..';
import { useStyletron } from '../../../Themes';

export default {
  title: 'Information/Banner',
  component: Banner,
};

const mediaStyles = {
  '@media screen and (max-width: 768px)': {
    maxWidth: '768px',
    maxHeight: '576px',
    flexDirection: 'column',
  },
};

export const Playground = () => {
  const [css] = useStyletron();

  return (
    <div className={`d-flex p-m align-items-center gap-s ${css(mediaStyles)}`}>
      <Banner
        imageUrl={'https://picsum.photos/600/300'}
        aspectRatio="16/9"
        captionTitle={'Are you new in patents?'}
        captionDescription={
          'Our e-learning centre is home to downloadable materials, videos, quizzes, live webinars, forums and much more to help you get from idea to impact.'
        }
        captionAction={() => {
          console.log('Caption click');
        }}
      />
      <Banner
        imageUrl={'https://picsum.photos/600/300'}
        aspectRatio="16/9"
        captionTitle={'Are you new in patents?'}
        captionDescription={
          'Our e-learning centre is home to downloadable materials, videos, quizzes, live webinars, forums and much more to help you get from idea to impact.'
        }
        captionAction={() => {
          console.log('Caption click');
        }}
      />
    </div>
  );
};
