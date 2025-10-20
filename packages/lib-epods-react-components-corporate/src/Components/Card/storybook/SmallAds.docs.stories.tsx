import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { Implode } from '@epo/epods-react-components/lib/Components/Implode';
import { DotView } from '@epo/epods-svg-icons/lib/Icons/DotView';
import { LocalOffer } from '@epo/epods-svg-icons/lib/Icons/LocalOffer';
import { LocationOn } from '@epo/epods-svg-icons/lib/Icons/LocationOn';
import React from 'react';
import { useStyletron } from '../../../Themes';
import { Button } from '../../Button';
import { Card, CardImage } from '../../Card';
import { CardLabel } from '../../CardLabel';

export default {
  title: 'Information/Card/Variants',
  component: Card,
};

export const _SmallAds = () => {
  const [css] = useStyletron();
  return (
    <Card shadow={false}>
      <CardImage url="https://picsum.photos/600/300">
        <div className="pt-m">
          <CardLabel>Small Ads</CardLabel>
        </div>
        <div className={`position-absolute mr-xs mt-xs d-flex gap-xs ${css({ right: '0', top: '0' })}`}>
          <Button
            theme="secondary"
            iconAfter="play_arrow"
            aria-label="action_name"
            onlyIcon
            shape="circular"
            size="small"
          />
          <Button
            theme="secondary"
            iconAfter="mode_edit"
            aria-label="action_name"
            onlyIcon
            shape="circular"
            size="small"
          />
          <Button
            theme="secondary"
            iconAfter="delete"
            aria-label="action_name"
            onlyIcon
            shape="circular"
            size="small"
          />
        </div>
      </CardImage>

      <div className="mt-m d-flex flex-column gap-xs">
        <div className="text-semibold c5s text-ds">30.01.2023</div>
        <h5 className="my-0">Mid century modern desk, made in Denmark</h5>
        <p className="my-0 display-card">100€ (NB)</p>
        <Implode
          separator={<MIcon icon="dot_view" size="11px" />}
          className="flex-wrap mt-xs"
          listClassName="flex-wrap text-semibold c5s"
        >
          <div className="d-flex align-items-center text-nowrap">
            <LocationOn className="mr-xxxs" size="16px" />
            Munich
          </div>
          <div className="d-flex align-items-center text-nowrap">
            <LocalOffer className="mr-xxxs" size="16px" />
            Offer
          </div>
        </Implode>
        <div className="d-flex align-items-center text-success mt-xs pt-m border-top">
          <DotView />
          <h6 className="m-0">Active</h6>
        </div>
      </div>
    </Card>
  );
};
