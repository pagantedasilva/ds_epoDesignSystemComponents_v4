import React from 'react';
import { TMarkerEntry } from '../SessionEvents.types';

interface Props {
  marker: TMarkerEntry;
  isVersion: boolean;
  'data-testid': string;
}

const MarkerSignature = (props: Props) => {
  const { marker, isVersion, 'data-testid': testId } = props;
  if (Array.isArray(marker.versions)) {
    const versions = marker.versions.filter((version) => version !== null);
    if (versions.length) {
      if (isVersion) {
        return <sub data-testid={`${testId}-version`}>{versions[0].version}</sub>;
      }
      return <span data-testid={`${testId}-content`}>{versions[0].content}</span>;
    }
  }
  return null;
};

export default MarkerSignature;
