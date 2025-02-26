import React from 'react';
import { Button } from '..';
import { Spinner } from '../../../../../lib-epods-react-components/src/Components/Spinner';

export default {
  title: 'Basics/Button/States/Loading',
  component: Button,
  args: {
    story: 'dev', // STORYBOOK :: SEARCH AND REPLACE
  },
};

export const Loading = () => {
  const [started, setStart] = React.useState(false);
  React.useEffect(() => {
    if (started) {
      setTimeout(() => {
        setStart(false);
      }, 3000);
    }
  }, [started]);

  return (
    <>
      <Button
        className="mr-m mb-m"
        startEnhancer={() => <Spinner className="mr-xxs" theme="inherit" />}
        text="Loading..."
      />
      <Button className="mr-m mb-m" isLoading={started} onClick={() => setStart(true)}>
        Start
      </Button>
    </>
  );
};
