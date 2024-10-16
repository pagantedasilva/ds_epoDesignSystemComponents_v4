1. Dónde esta la iconografía?
- V3: 
- V4: 

-- SVG: packages/lib-epods-svg-icons
-- FONT: packages/lib-epods-react-components/src/Themes/..


2. Que necesitamos de UX
- Export de Icon moon
- Github disscussions: https://git.epo.org/orgs/design-system/discussions/1042
- OpenText: https://csprod-epo.opentext.cloud/otcs/llisapi.dll/app/nodes/33614456


Iconos como tipografía, necesitamos:
- La fuente en Base64
- Los estilos CSS para cada icono

Iconos como Componetnes SVG, necesitamos:
- El archivo *.svg del export en la carperta del script
- Ejecutar el script -> OUPUT: 1200 componentes SVG



3. Como funciona el script
SVG Icons:
- 1. Run script
- 2. Copy Icons barrel para Rollup
- 3. Copy data Array para storybook table



4. Como exponemos la iconografia

import {MIcon} "@-components/lib/components/Icon"
import {Warning} from "@-icons/lib/Icons/Warning"

//ligatyura
<MIcon icon="warning" size="18px" color="red" />

/Nombre componente SVG
<Warning  size="18px" color="red" />

5. Final checks
lib/Icons/*/index2.js