import React from 'react';
import { Banner } from '..';
import { useStyletron } from '../../../Themes';
import { argTypes } from './config/argTypes';

export default {
  title: 'Information/Banner',
  component: Banner,
  argTypes: argTypes,
};

const mediaStyles = {
  '@media screen and (max-width: 768px)': {
    maxWidth: '768px',
    maxHeight: '576px',
    flexDirection: 'column',
  },
};

export const Playground = ({ imageUrl, aspectRatio, maxHeight, maxWidth, ...args }) => {
  const [css] = useStyletron();

  return (
    <div className={`d-flex p-m align-items-center gap-s ${css(mediaStyles)}`}>
      <Banner
        imageUrl={imageUrl}
        aspectRatio={aspectRatio}
        captionTitle={'Are you new in patents?'}
        captionDescription={
          'Our e-learning centre is home to downloadable materials, videos, quizzes, live webinars, forums and much more to help you get from idea to impact.'
        }
        captionAction={() => {
          console.log('Banner click');
        }}
        maxHeight={maxHeight}
        maxWidth={maxWidth}
        {...args}
      />
      <Banner
        imageUrl={imageUrl}
        aspectRatio={aspectRatio}
        captionTitle={'Are you new in patents?'}
        captionDescription={
          'Our e-learning centre is home to downloadable materials, videos, quizzes, live webinars, forums and much more to help you get from idea to impact.'
        }
        captionAction={() => {
          console.log('Banner click');
        }}
        maxHeight={maxHeight}
        maxWidth={maxWidth}
        {...args}
      />
    </div>
  );
};
