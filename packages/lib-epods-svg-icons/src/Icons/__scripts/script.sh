#!/bin/bash


find .. -maxdepth 1 -type d ! -name '_*' ! -name '.' ! -name '..' -exec rm -rf {} +

cat EPO-DS-Custom-Icon-Font-V2.svg | grep unicode | grep -v '&#' > input.tmp
file='input.tmp'

echo "export const TableIcons = () => { return (<table>" > Table.tmp
echo "export const data = [" > Data.tmp
echo "import React from 'react';" > Data.tsx
echo "export const iconsBarrel = {input: [" >> rollup.barrel.icons.ts
echo "export default [" > ligature_list.tmp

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
		echo "import { $name } from '@epo/epods-svg-icons/lib/Icons/$name';" >> Data.tsx

		echo "{ data: { title: '$name', text: '$name', tag: <$name />, ligature: '$ligature', description: 'import { $name } from \"@epo/epods-svg-icons/lib/Icons/$name\"', }, }," >> Data.tmp
		echo "'src/Icons/$name/index.tsx'," >> rollup.barrel.icons.ts
    echo "'$ligature'," >> ligature_list.tmp
	fi

done < $file
echo "];" >> ligature_list.tmp
cat ligature_list.tmp >> ligature_list1.ts
echo "], };" >> rollup.barrel.icons.ts
echo "];" >> Data.tmp
cat Data.tmp >> Data.tsx

rm Data.tmp
rm input.tmp

rm Table.tmp
rm ligature_list.tmp

rm ../../../config-files/rollup.barrel.icons.ts
mv rollup.barrel.icons.ts rollup.barrel.icons2.ts
awk '!seen[tolower($0)]++' rollup.barrel.icons2.ts > rollup.barrel.icons.ts
mv rollup.barrel.icons.ts ../../../config-files/rollup.barrel.icons.ts
rm rollup.barrel.icons2.ts

rm ../../../../lib-epods-react-components/src/Components/Icon/storybook/Data.tsx
rm ../../../../lib-epods-react-components/src/Components/Icon/utils/ligature_list.ts
mv Data.tsx Data2.tsx
awk '!seen[tolower($0)]++' Data2.tsx > Data.tsx
mv Data.tsx ../../../../lib-epods-react-components/src/Components/Icon/storybook/Data.tsx
rm Data2.tsx

# remove duplicate ligatures from the ligature_list (case-sensitive)
awk '!seen[$0]++' ligature_list1.ts > ligature_list.ts
rm ligature_list1.ts

# save the icon ligature list
mv ligature_list.ts ../../../../lib-epods-react-components/src/Components/Icon/utils/ligature_list.ts
