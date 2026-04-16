import { ReactElement } from 'react';
import { VERSION_MAPPING } from './constants';

export type IconType = keyof typeof VERSION_MAPPING;

export enum EIconSourceMap {
  SVG = 'SVG-based component',
  V2 = 'EPO-DS-Custom-Icon-Font-V2',
  V3 = 'EPO-DS-Icon-Font-V3',
}

export const SOURCE_PACKAGE_MAP: Record<string, string> = {
  [EIconSourceMap.SVG]: '@epo/epods-svg-icons',
  [EIconSourceMap.V2]: '@epo/epods-react-components',
  [EIconSourceMap.V3]: '@epo/epods-react-components',
};

export interface SVGIconData {
  text: string;
  tag: ReactElement | ((size: string, color?: string) => React.JSX.Element) | string;
  ligature: string;
  description: string;
}

interface IconData extends Omit<SVGIconData, 'description'> {
  type?: IconType;
  source?: EIconSourceMap;
  version: string;
  title: string;
  import: string;
  usage: string;
  groupKey: string;
}

export type TIconData = {
  data: IconData;
};

export type ManifestEntry = {
  filename: string;
  codepoint: string;
  ligatures: string[];
  hash: string;
};
