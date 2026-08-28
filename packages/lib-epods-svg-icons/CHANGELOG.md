# @epo/epods-svg-icons version 4

Enforced usage of version-specific aliases for `@epo/epods-svg-icons` to comply with EPO Google Artifact Registry (GAR) retention policy.
All consumers `@epo/epods-svg-icons` starting from version 4 must install the package using an alias that targets the appropriate major version:

```
  npm install @epo/epods-svg-icons@npm:@epo/epods-svg-icons-v4@^4.5.0
```

Please update your package.json accordingly.

> ⚠️ **IMPORTANT!**
> Omitting the alias may result in incorrect version resolution or package unavailability due to GAR cleanup routines.

---

## 4.5.0 (2026-08-27)

### Feat

- **EPO-DS-Icon-Font-V3 (Experimental)** ([#807](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/807)): implemented updates from `EPO-DS-Icon-Font-V3` releases [v0.12.0 - v0.15.0](https://git.epo.org/design-system/icon-library/releases):
  - added the `ConvertToText`, `CrossReference`, `InfoOffOutline`, `LIPLogo`, `PencilPlus`, `PIPLogo`, `Polyline` and `VectorSearch` icons

#

## 4.4.0 (2026-06-25)

### Feat

- **EPO-DS-Icon-Font-V3 (Experimental)** ([#715](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/715)): implemented updates from `EPO-DS-Icon-Font-V3` releases [v0.9.0 - v0.11.0](https://git.epo.org/design-system/icon-library/releases):
  - added the `CDMLogo` (with additional ligature `client_data_management`), `ImageSearch`, `XmlDoc`, `RequestAcceleration`, `Ampersand`, `StandardDeficiency`, `Add` and `Remove` icons
  - updated the `EnglishLanguage`, `FrenchLanguage`, `DeutschLanguage`, `StandardClauses` and `StrikethroughS` icons

#

## 4.3.0 (2026-04-21)

### Feat

- **EPO-DS-Icon-Font-V3 (Experimental)** ([#625](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/625)):
  - added ESM barrel entry for new `EPO-DS-Icon-Font-V3` icons (starting from [v0.1.0](https://git.epo.org/design-system/icon-library/releases)). Now you can import them with a root import: `import { AiStars, Stamp, IconComponentProps } from '@epo/epods-svg-icons';`
  - implemented updates from `EPO-DS-Icon-Font-V3` releases [v0.6.0 - v0.8.0](https://git.epo.org/design-system/icon-library/releases):
    - added new icon components: `ApprovalDelegation` (with additional ligatures `general_authorisation`, `GENA`), `InsertContent`, `InsertDocumentNumber`, `InsertDocumentReference`, `InsertReference`, `InsertToCursor`, `InsertToSection`, `Stamp`, `ZoomInAlt`, `ZoomOutAlt` and `SaveZoomAlt`

#

## 4.2.0 (2025-10-20)

### Feat

- **EPO-DS-Icon-Font-V3 (Experimental)** ([#428](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/428)): implemented updates from `EPO-DS-Icon-Font-V3` releases [v0.4.0 - v0.5.0](https://git.epo.org/design-system/icon-library/releases)
  - added new icon components: `BoALogo`, `SearchOverviewLogo`, `EDrexLogo`, `FormatListNested`
  - updated icon `AnseraLogo`

#

## 4.1.0 (2025-07-29)

### Feat

- **EPO-DS-Icon-Font-V3 (Experimental)**: added new icons from [v0.3.1](https://git.epo.org/design-system/icon-library/releases): `edit_square`, `edit_square_outline`, `ai_stars` ([#380](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/380))

### Bug Fixes

- **EPO-DS-Custom-Icon-Font-V2**: fixed rendering of some icons with `horiz-adv-x` attribute ([#380](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/pull/380))
