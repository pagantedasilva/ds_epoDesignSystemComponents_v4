import React from 'react';
import { Card } from '..';
import { useStyletron } from '../../../Themes';
import { CardLabel } from '../../CardLabel';

export default {
  title: 'Information/Card/Variants',
  component: Card,
};

// TODO: review with UX on second iteration, this implementation is not good enough
export const _Stories = () => {
  const [css] = useStyletron();

  const Divider = () => {
    return (
      <div
        className={css({
          width: '34px',
          height: '5px',
          background: 'white',
          margin: '25px',
        })}
      />
    );
  };

  return (
    <Card
      shadow={false}
      noPadding
      className={css({
        backgroundImage: 'url("https://picsum.photos/600/300")',
        backgroundColor: '#E9EEF1',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundPositionY: '25%',
        backgroundPositionX: '50%',
        height: 'var(--epods-contentcard-overlay-height)',
      })}
    >
      <CardLabel position="left" className="mt-m position-absolute">
        Stories
      </CardLabel>
      <div
        className={
          'text-inverted px-m2 py-xl w-100 h-100 d-flex flex-column align-items-center justify-content-center text-center ' +
          css({ textShadow: '1px 1px 5px black' })
        }
      >
        <h5 className="my-0 h3 font-italic">In search of a better tomorrow</h5>
        <Divider />
        <p className="my-0 h5">
          Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et
          dolore magna aliquyam erat, sed diam voluptua.
        </p>
      </div>
    </Card>
  );
};
