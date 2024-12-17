#!/bin/bash

# remove folders with icons and service files
find .. -maxdepth 1 -type d ! -name '_*' ! -name '.' ! -name '..' -exec rm -rf {} +

# extract lines from SVG file EPO-DS-Custom-Icon-Font-V2.svg that contain unicode while excluding those with HTML-encoded entities (&#). The result is saved in input.tmp
cat EPO-DS-Custom-Icon-Font-V2.svg | grep unicode | grep -v '&#' > input.tmp
file='input.tmp'

echo "export const data = [" > Data.tmp
echo "import React from 'react'" > Data.tsx
echo "export const iconsBarrel = {input: [" >> rollup.barrel.icons.ts

while read line; do
	name=`echo $line | cut -d'=' -f2 | cut -d'"' -f2 | tr '-' '_' | tr 1234567890 ABCDEFGHIO | sed -r 's/(^|_)([a-z])/\U\2/g' | tr -d '_'`
	nname=`echo $line | cut -d'=' -f2 | cut -d'"' -f2`
	ligature=`echo $line | cut -d'=' -f3 | cut -d'"' -f2`
	svg=`echo $line | cut -d'=' -f5 | cut -d'"' -f2`
	#echo $name $nname
	if [ ! -d "../$name" ] 
	then

		cp -r ./_Component ../$name
		sed -i "s/PLACEHOLDERICON/$name/g" ../$name/index.tsx || echo error: $name
		sed -i "s/PLACEHOLDERSVG/$svg/g" ../$name/index.tsx || echo error: $name
		echo "import { $name } from './$name'" >> Data.tsx

		echo "{ data: { title: '$name', text: '$name', tag: <$name />, ligature: '$ligature', description: 'import { $name } from \"@epo/epods-react-components/lib/Icons/$name\"', }, }," >> Data.tmp
		echo "'src/Icons/$name/index.tsx'," >> rollup.barrel.icons.ts
	fi

done < $file

echo "], };" >> rollup.barrel.icons.ts
echo "];" >> Data.tmp
cat Data.tmp >> Data.tsx

rm Data.tmp
rm input.tmp

rm ../../../config-files/rollup.barrel.icons.ts
# save the uppercase icon name duplicates in the barrel (no breaking changes)
mv rollup.barrel.icons.ts ../../../config-files/rollup.barrel.icons.ts

# save the uppercase icon name duplicates for storybook
mv Data.tsx ../Data.tsx