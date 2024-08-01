import React from 'react';
import { Button } from '..';
import { Link } from '../../../../../lib-epods-react-components/src/Components/Link';

export default {
  title: 'Basics/Button/Patterns/Hierarchy',
  component: Button,
  args: {
    story: 'dev', // STORYBOOK :: SEARCH AND REPLACE
  },
};

export const Hierarchy = () => {
  return (
    <div className="d-flex justify-content-between align-items-center">
      <div className="d-flex align-items-center">
        <Button className="mr-s" theme="tertiary">
          Download
        </Button>
        <Link href="#" className="mr-s">
          Read more
        </Link>
      </div>
      <div className="d-flex align-items-center">
        <Button className="mr-s" theme="secondary">
          Cancel
        </Button>
        <Button className="mr-s">Send</Button>
      </div>
    </div>
  );
};
