## Dependency Management: alias requirement for `@epo/epods-react-components` (related to the installed versions 0, 1, 2, => 4)

To comply with the EPO Google Artifact Registry (GAR) retention policy, consumers must now install the `@epo/epods-react-components` package using an alias that points to the GAR-published version with a major-version-specific suffix.

### Change details:

- Every major version (except v3) is published with a suffix (`-<major version>`), (e.g., @epo/epods-react-components-v4 for version 4).
- Consumers must reference the package using the `npm:` alias format in the `package.json`.

### Install with alias

```
npm install @epo/epods-react-components@npm:@epo/epods-react-components-v4@^4.3.0
```

### Required format:

```json
// package.json

"dependencies": {
  "@epo/epods-react-components": "npm:@epo/epods-react-components-v4@^4.3.0"
}
```

### Benefits:

- Ensures reliable resolution of major versions.
- Aligns with GAR’s versioned retention and cleanup policy.
- Enables the coexistence of multiple major versions in the registry and supports GAR retention rules for versioned packages.

> ⚠️ **IMPORTANT!**
>
> Omitting the alias may result in incorrect version resolution or package unavailability due to GAR cleanup routines.
