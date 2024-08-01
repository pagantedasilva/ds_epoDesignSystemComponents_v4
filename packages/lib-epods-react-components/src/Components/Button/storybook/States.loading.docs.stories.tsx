import React from 'react';

import { Button, ButtonProps } from '..';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { TButton } from '..';
import { OpenInNew } from '@epo/epods-svg-icons/lib/Icons/OpenInNew';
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
      source: {
        type: 'code',
        code: `export const Example = () => {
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
			<Button className="mr-m mb-m" startEnhancer={() => <Spinner theme='inherit' />} text="loading..." />
			<Button className="mr-m mb-m" isLoading={started} onClick={() => setStart(true)}>
				Start
			</Button>
		</>
	);
};`,
      },
    },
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
      <Button className="mr-m mb-m" startEnhancer={() => <Spinner theme="inherit" />} text="loading..." />
      <Button className="mr-m mb-m" isLoading={started} onClick={() => setStart(true)}>
        Start
      </Button>
    </>
  );
};
