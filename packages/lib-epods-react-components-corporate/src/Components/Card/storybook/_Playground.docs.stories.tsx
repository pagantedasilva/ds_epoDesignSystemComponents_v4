import React from 'react';
import { Card } from '..';
import { Button } from '../../../../../lib-epods-react-components/src/Components/Button';
import {
  PriorityContainer,
  ToggleDropdownButton,
} from '../../../../../lib-epods-react-components/src/Components/Priority-container';
import { useResizeDetector } from '../../../../../lib-epods-react-components/src/Lib/ResizeDetector';

export default {
  title: 'Information/Card',
  component: Card,
  argTypes: {},
};

export const _Playground = (args: any) => {
  const [showTag, setShowTag] = React.useState(true);
  return (
    <div className="p-m b-m">
      <Card>Example</Card>
    </div>
  );
};

export const PlaygroundLite = ({ logo, appName, globalMenu, rightSide, leftSide, ...args }: any) => {
  const { width, ref } = useResizeDetector<HTMLDivElement>({
    refreshMode: 'debounce',
    refreshRate: 2000,
    skipOnMount: true,
  });
  const middleRef = React.useRef();

  /* 	React.useEffect(() => {
		if (width) {
			ref && ref.current.css(display: 'none')
			setTimeout(() => {
				ref.current.css(display: 'flex')
			}, 500)
		}
	  }, [width]); */

  return (
    <div className="d-flex border" ref={ref}>
      <div className="flex-shrik-0">=</div>
      <div className="flex-shrik-0">
        <Button className="mr-s">Bla Bla</Button>
        <Button className="mr-s d-xs-none d-sm-none d-md-none d-lg-inline">Bla Bla</Button>
      </div>
      <div className="d-flex flex-grow-1 justify-content-between" ref={middleRef}>
        <div>left</div>
        <div>right</div>
      </div>
      <PriorityContainer
        onChangeWidth={(width) => console.log(width)}
        minWidth="0"
        dropdown={({ dropdownItems }) => (
          <ToggleDropdownButton children={dropdownItems} size="large" theme="primary" shape="square" />
        )}
      >
        <Button>A</Button>
        <Button>B</Button>
        <Button>C</Button>
        <Button>D</Button>
      </PriorityContainer>
    </div>
  );
};
