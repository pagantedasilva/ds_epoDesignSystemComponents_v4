import React from 'react';
import { Button } from '../../../Button';

const AiContainer = ({ close }) => (
  <div>
    <div className="h-100 p-m">Content of AI panel</div>
    <hr className="p-0 mx-0 my-m bg-transparent border-0 border-top border-light flex-shrink-0" />
    <div className="px-m d-flex justify-content-end">
      <div>
        <Button onClick={() => close()}>Close</Button>
      </div>
    </div>
  </div>
);

export default AiContainer;
