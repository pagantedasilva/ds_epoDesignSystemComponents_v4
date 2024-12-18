import React from 'react';
import { Banner } from '..';
import { argTypes } from './config/argTypes';
import { useStyletron } from '../../../Themes';
import { mediaStyles } from './styles';

export default {
  title: 'Information/Banner',
  component: Banner,
  argTypes: argTypes,
};

export const Playground = () => {
  const [css] = useStyletron();
  const item = {
    title: 'Are you new in patents?',
    description:
      'Our e-learning centre is home to downloadable materials, videos, quizzes, live webinars, forums and much more to help you get from idea to impact.',
    type: 'Basic',
    imageUrl: 'https://picsum.photos/600/300',
    aspectRatio: '16 / 9',
  };

  return (
    <div className={`d-flex p-m align-items-center gap-s ${css(mediaStyles())}`}>
      <Banner item={item} />
      <Banner item={item} />
    </div>
  );
};
