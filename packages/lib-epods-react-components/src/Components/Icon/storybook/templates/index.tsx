import React, { useCallback, useState } from 'react';
import { TButton } from '../../../Button';
import { V3, VERSION_MAPPING } from '../config/constants';
import { EIconSourceMap, IconType, ManifestEntry, SOURCE_PACKAGE_MAP, SVGIconData, TIconData } from '../config/types';
import { Tooltip } from '../../../Tooltip';
import { MIcon } from '../..';
import { Truncated } from '../../../Typography';
import { colors } from '../../styles';

export const iconBodyTemplate = (size: string, color?: string) => (rowData: TIconData) => {
  const { tag, ligature, version } = rowData.data;

  // TODO remove after color preset added to svg package
  const isPresetColor = ['success', 'error', 'warning', 'info', 'validated', 'information'].includes(color);
  const colorDefinition = isPresetColor ? colors[color] : color;

  if (tag) {
    return typeof tag === 'function' ? tag(size, colorDefinition) : tag;
  }

  if (version?.includes('4')) {
    return (
      <span className="set-v3">
        <MIcon icon={ligature} size={size} color={color} />
      </span>
    );
  }

  return <MIcon icon={ligature} size={size} color={color} />;
};

export const ligatureTemplate = (rowData: TIconData) => (
  <Truncated className="text-small text-overflow-ellipsis mb-0">{rowData.data.ligature}</Truncated>
);

export const codeBodyTemplate = (field: 'import' | 'usage', copyButtonAriaLabel: string) => (rowData: TIconData) => (
  <CopyableCode value={rowData.data[field]} copyButtonAriaLabel={copyButtonAriaLabel} />
);

export const versionTemplate = {
  header: () => (
    <div className="d-flex gap-s">
      <span>{'Version'}</span>
      <Tooltip content="Icon is available from package version">
        <span>
          <MIcon icon="info_outline" />
        </span>
      </Tooltip>
    </div>
  ),
  body: (rowData: TIconData) => (
    <div>
      <div>{rowData.data.version}</div>
      <div style={{ fontSize: '11px', opacity: 0.7 }}>{SOURCE_PACKAGE_MAP[rowData.data.source]}</div>
    </div>
  ),
};

const CopyableCode = ({ value, copyButtonAriaLabel }: { value: string; copyButtonAriaLabel: string }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(value).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }, [value]);

  return (
    <div id="copy-block" className="d-flex p-s justify-content-between align-items-center gap-s bg-canvas rounded-sm">
      <code style={{ fontSize: '10px' }}>{value}</code>
      <TButton
        size="mini"
        tooltip={{
          content: copyButtonAriaLabel,
        }}
        theme="tertiary-phantom"
        aria-label={copyButtonAriaLabel}
        iconAfter={copied ? 'check' : 'content_copy'}
        onClick={handleCopy}
        overrides={{
          BaseButton: {
            style: {
              minWidth: undefined,
              width: `var(--epods--button-mini-height)`,
            },
          },
        }}
      />
    </div>
  );
};

const base64Template = (ligature: string, version: string, source: EIconSourceMap, groupKey: string): TIconData => ({
  data: {
    type: 'BASE64',
    version,
    title: ligature,
    source,
    text: '-',
    tag: undefined,
    ligature,
    import: "import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';",
    usage: `<MIcon icon="${ligature}"/>`,
    groupKey,
  },
});

const defineIconVersion = (ligature: string, type: IconType) => {
  const version = Object.entries(VERSION_MAPPING[type]).find((list: [string, string[]]) => {
    for (const item of list[1]) {
      if (ligature.includes(item)) {
        return true;
      }
    }
    return false;
  })?.[0];
  const defaultVersion = type === 'SVGV2' ? 'v4.0' : V3;
  return version ?? defaultVersion;
};

export const buildBase64IconData = (entries: ManifestEntry[]): TIconData[] => {
  const data = new Set<TIconData>();
  entries.forEach((entry) => {
    const groupKey = entry.ligatures.join(', ');

    entry.ligatures.forEach((ligature) => {
      const version = defineIconVersion(ligature, 'BASE64');
      if (version === V3) {
        data.add(base64Template(ligature, version, EIconSourceMap.V2, groupKey));
        data.add(base64Template(ligature, 'v4.3', EIconSourceMap.V3, groupKey));
      } else {
        data.add(base64Template(ligature, version, EIconSourceMap.V3, groupKey));
      }
    });
  });
  return [...data];
};

export const updateSVGIconData = (svgData: { data: SVGIconData }[], type: IconType): TIconData[] => {
  return svgData.map((svg) => ({
    data: {
      ...svg.data,
      type: type,
      version: defineIconVersion(svg.data.ligature, type),
      title: svg.data.ligature,
      source: type === 'SVGV2' ? EIconSourceMap.SVGV2 : EIconSourceMap.SVGV3,
      import: svg.data.description,
      usage: `<${svg.data.text} />`,
      groupKey: svg.data.ligature,
    },
  }));
};

export const sourceBodyTemplate = (rowData: TIconData) => <div className="text-small">{rowData.data.source}</div>;
