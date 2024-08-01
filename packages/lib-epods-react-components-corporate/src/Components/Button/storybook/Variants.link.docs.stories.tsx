import React from 'react';
import { OpenInNew } from '../../../../../lib-epods-react-components/src/Icons/OpenInNew';
import { Button } from '..';

export default {
  title: 'Basics/Button/Variants/Link',
  component: Button,
  args: {
    story: 'dev', // STORYBOOK :: SEARCH AND REPLACE
  },
};

export const Link = () => {
  return (
    <>
      <div className="mb-m">
        <Button
          $as="a"
          target="_blank"
          href={'#'}
          endEnhancer={<OpenInNew size="var(--epods--button-default-icon-size)" />}
          className="mr-s"
        >
          Primary link
        </Button>
        <Button
          $as="a"
          target="_blank"
          href={'#'}
          theme="secondary"
          endEnhancer={<OpenInNew size="var(--epods--button-default-icon-size)" />}
          className="mr-s"
        >
          Secondary link
        </Button>
        <Button
          $as="a"
          target="_blank"
          href={'#'}
          theme="tertiary"
          endEnhancer={<OpenInNew size="var(--epods--button-default-icon-size)" />}
          className="mr-s"
        >
          Tertiary link
        </Button>
      </div>
    </>
  );
};
