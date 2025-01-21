import React from 'react';

import { Primary } from '@storybook/addon-docs';
import { Button } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Spinner } from '../../Spinner';

export default {
  title: 'Basics/Button/States/Loading',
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

export const Loading = () => {
  const [started, setStart] = React.useState(false);
  const [startedB, setStartB] = React.useState(false);
  React.useEffect(() => {
    if (started) {
      setTimeout(() => {
        setStart(false);
      }, 3000);
    }
  }, [started]);

  React.useEffect(() => {
    if (startedB) {
      setTimeout(() => {
        setStartB(false);
      }, 3000);
    }
  }, [startedB]);

  return (
    <>
      <Button
        className="mr-m mb-m"
        onClick={() => setStart(true)}
        startEnhancer={started ? () => <Spinner theme="inherit" className="mr-xs" /> : undefined}
      >
        {started ? 'Loading...' : 'Start'}
      </Button>
      <Button className="mr-m mb-m" isLoading={startedB} onClick={() => setStartB(true)}>
        Start
      </Button>
    </>
  );
};
