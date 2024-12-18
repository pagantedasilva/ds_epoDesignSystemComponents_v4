import React from 'react';
import { Banner } from '..';
import { useStyletron } from '../../../Themes';
import { mediaStyles } from './styles';

export default {
  title: 'Information/Banner',
  component: Banner,
};

export const Playground = () => {
  const [css] = useStyletron();
 
  return (
    <div className={`d-flex p-m align-items-center gap-s ${css(mediaStyles())}`}>
      <Banner
        imageUrl={'https://picsum.photos/600/300'}
        aspectRatio="16/9"
        captionTitle={'Are you new in patents?'}
        captionDescription={
          'Our e-learning centre is home to downloadable materials, videos, quizzes, live webinars, forums and much more to help you get from idea to impact.'
        }
        captionAction={()=>{console.log('Teste')}}
      />
      <Banner
        imageUrl={'https://picsum.photos/600/300'}
        aspectRatio="16/9"
        captionTitle={'Are you new in patents?'}
        captionDescription={
          'Our e-learning centre is home to downloadable materials, videos, quizzes, live webinars, forums and much more to help you get from idea to impact.'
        }
        captionAction={()=>{console.log('Teste')}}
      />
    </div>
  );
};
