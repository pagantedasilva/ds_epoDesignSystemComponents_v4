import React from 'react';

import { Button, ButtonProps } from '..';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { TButton } from '..';
import { OpenInNew } from '@epo/epods-svg-icons/lib/Icons/OpenInNew';

export default {
  title: 'Basics/Button/Variants/Link',
  component: Button,
  args: {
    story: 'dev', // STORYBOOK :: SEARCH AND REPLACE
  },
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
    },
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
