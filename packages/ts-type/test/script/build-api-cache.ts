
import { globSync } from "fast-glob";
import { join } from 'path';
import { __ROOT, __TEST_CACHE } from '../__root';
import { outputJSONSync } from '@bluelovers/fs-json';
import { readFileSync } from 'fs';

const API_CACHE_PATH = join(__TEST_CACHE, 'api-cache');
const LIB_PATH = join(__ROOT, 'lib');

const files = globSync([
	'**/*.ts',
	'!**/*.d.ts',
], {
	cwd: LIB_PATH,
	onlyFiles: true,
	unique: true,
});

outputJSONSync(join(__TEST_CACHE, 'api-file-list.json'), files);

const seenMap = new Map<string, string[]>();
const fileTypesMap = new Map<string, Record<string, string>>();

const EXPORT_TYPE_RE = /^export\s+type\s+([A-Za-z_$][\w$]*)/;

for (const file of files)
{
	const filePath = join(LIB_PATH, file);
	const outputPath = join(API_CACHE_PATH, file + '.json');

	const content = readFileSync(filePath, 'utf-8');

	const type: Record<string, string> = {};

	for (const line of content.split('\n'))
	{
		const match = EXPORT_TYPE_RE.exec(line);

		if (!match)
		{
			continue;
		}

		const typeName = match[1];
		const snippet = line.trim().slice(0, 60);

		type[typeName] = snippet;

		const seen = seenMap.get(typeName);

		if (seen)
		{
			seen.push(file);
		}
		else
		{
			seenMap.set(typeName, [file]);
		}
	}

	outputJSONSync(outputPath, {
		type,
	});

	fileTypesMap.set(file, type);
}

const duplicatedTypes: Record<string, string[]> = {};

for (const [typeName, seenFiles] of seenMap)
{
	if (seenFiles.length > 1)
	{
		duplicatedTypes[typeName] = seenFiles;
	}
}

outputJSONSync(join(__TEST_CACHE, 'api-duplicated-types.json'), duplicatedTypes);

outputJSONSync(join(__TEST_CACHE, 'api-file-type-map.json'), Object.fromEntries(fileTypesMap));


