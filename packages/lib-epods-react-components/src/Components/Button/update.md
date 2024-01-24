# Migration to v4

## Migration guide

While moving from DSv3 to DSv4, there were no major changes for Button component, only some props were renamed or removed. The changes to do are the following:

* The `text` prop, has been removed, `children` property should be used instead
* The `buttongroupShape` prop, has been renamed to `buttonGroupShape`

See the [Prop updates](#prop-updates) section for more details on prop changes.

## Prop updates

|Name|Comment|
|----|-------|
| text | Property deprecated, use `children` instead |
| parentTheme | Property removed, unused |
| groupPosition | Property removed, unused |
| key | Property removed, unused |
| buttongroupShape | Internal property renamed to `buttonGroupShape` |
