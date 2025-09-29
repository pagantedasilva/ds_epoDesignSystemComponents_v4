import React from 'react';
import { Card } from '../../Components/Card';
import { PlaceholderComponent } from '@epo/epods-react-components/lib/Utilities/utils/Storybook/Customs';

export const CardExample = ({ showGrid, title = '' }: any) => {
  return (
    <Card header={'Card header ' + title}>
      <div className="container-fluid position-relative">
        {showGrid && <Grid />}
        <div className="d-flex flex-wrap justify-content-between row  position-relative">
          <div className="mt-0 mb-0 order-2 order-sm-1 order-md-2 order-xl-1 col-xs-12 col-sm-6 col-md-12 col-xl-8 mb-s no-gutter">
            <PlaceholderComponent />
          </div>
          <div className="order-1 order-sm-2 order-md-1 order-xl-2 col-xs-12 col-sm-6 col-md-12 col-xl-4 p-0 pl-sm-s pl-md-0 pl-xl-s ">
            <img className="w-100 h-auto" src="https://picsum.photos/130" alt="an abstract background" />
          </div>
        </div>
      </div>
    </Card>
  );
};

export const Grid = ({ gutter = true, color = 'bg-canvas' }: any) => {
  const _gutter = gutter ? 'shadow-border' : 'border no-gutter';
  return (
    <div className="row h-100 w-100 bg position-absolute">
      {/* XS & SM: show 4 columns for <768px */}
      <div className={'col-xs-1 col-sm-1 d-md-none h-100 ' + _gutter}>
        <div className={color + ' h-100 border-top border-bottom border-light'}>col 1</div>
      </div>
      <div className={'col-xs-1 col-sm-1 d-md-none h-100 ' + _gutter}>
        <div className={color + ' h-100 border-top border-bottom border-light'}>col 2</div>
      </div>
      <div className={'col-xs-1 col-sm-1 d-md-none h-100 ' + _gutter}>
        <div className={color + ' h-100 border-top border-bottom border-light'}>col 3</div>
      </div>
      <div className={'col-xs-1 col-sm-1 d-md-none h-100 ' + _gutter}>
        <div className={color + ' h-100 border-top border-bottom border-light'}>col 4</div>
      </div>

      {/* MD and up: show 12 columns for >=768px */}
      <div className={'col-md-1 col-xl-1 d-none d-md-block h-100 ' + _gutter}>
        <div className={color + ' h-100 border-top border-bottom border-light'}>col 01</div>
      </div>
      <div className={'col-md-1 col-xl-1 d-none d-md-block h-100 ' + _gutter}>
        <div className={color + ' h-100 border-top border-bottom border-light'}>col 02</div>
      </div>
      <div className={'col-md-1 col-xl-1 d-none d-md-block h-100 ' + _gutter}>
        <div className={color + ' h-100 border-top border-bottom border-light'}>col 03</div>
      </div>
      <div className={'col-md-1 col-xl-1 d-none d-md-block h-100 ' + _gutter}>
        <div className={color + ' h-100 border-top border-bottom border-light'}>col 04</div>
      </div>
      <div className={'col-md-1 col-xl-1 d-none d-md-block h-100 ' + _gutter}>
        <div className={color + ' h-100 border-top border-bottom border-light'}>col 05</div>
      </div>
      <div className={'col-md-1 col-xl-1 d-none d-md-block h-100 ' + _gutter}>
        <div className={color + ' h-100 border-top border-bottom border-light'}>col 06</div>
      </div>
      <div className={'col-md-1 col-xl-1 d-none d-md-block h-100 ' + _gutter}>
        <div className={color + ' h-100 border-top border-bottom border-light'}>col 07</div>
      </div>
      <div className={'col-md-1 col-xl-1 d-none d-md-block h-100 ' + _gutter}>
        <div className={color + ' h-100 border-top border-bottom border-light'}>col 08</div>
      </div>
      <div className={'col-md-1 col-xl-1 d-none d-md-block h-100 ' + _gutter}>
        <div className={color + ' h-100 border-top border-bottom border-light'}>col 09</div>
      </div>
      <div className={'col-md-1 col-xl-1 d-none d-md-block h-100 ' + _gutter}>
        <div className={color + ' h-100 border-top border-bottom border-light'}>col 10</div>
      </div>
      <div className={'col-md-1 col-xl-1 d-none d-md-block h-100 ' + _gutter}>
        <div className={color + ' h-100 border-top border-bottom border-light'}>col 11</div>
      </div>
      <div className={'col-md-1 col-xl-1 d-none d-md-block h-100 ' + _gutter}>
        <div className={color + ' h-100 border-top border-bottom border-light'}>col 12</div>
      </div>
    </div>
  );
};
