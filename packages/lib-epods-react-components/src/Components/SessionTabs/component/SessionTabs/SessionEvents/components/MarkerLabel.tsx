import React from 'react';
import MarkerSignature from './MarkerSignature';
import { TMarkerEntry } from '../SessionEvents.types';

interface Props {
  markers: {
    data?: TMarkerEntry[];
  };
  'data-testid': string;
}

const MarkerLabel = (props: Props) => {
  const { markers, 'data-testid': testId } = props;
  if (markers.data) {
    return (
      <span>
        {markers.data?.map((marker, index) => {
          return (
            <span key={`signature_${marker.name}`} data-testid={`${testId}-marker-label`}>
              <span data-testid={`${testId}-marker-name`}>{marker.name}</span>
              <MarkerSignature
                marker={marker}
                isVersion={true}
                data-testid={`${testId}-marker-signature`}
              />
            </span>
          );
        })}
      </span>
    );
  }
  return null;
};

export default MarkerLabel;
