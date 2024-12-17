import React from 'react';
import { Banner } from '../index';
import { useStyletron } from '../../../Themes';
import { argTypes } from './config/argTypes';

export default {
  title: 'Information/Banner',
  component: Banner,
  argTypes: argTypes,
};

export const Playground = () => {
  const [css] = useStyletron();

  return (
    <div className="d-flex p-m align-items-center">
      <Banner
        imageUrl="https://picsum.photos/600/300"
        aspectRatio={16 / 9} 
        captionTitle="Report on e-GCC meeting"
        captionDescription="Our e-learning centre is home to downloadable materials, videos, quizzes, live webinars, forums and much more to help you get from idea to impact."
      />
    </div>
  );
};
