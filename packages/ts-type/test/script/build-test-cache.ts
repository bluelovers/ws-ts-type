
import { globSync } from "fast-glob";
import { join } from 'path';
import { __ROOT, __TEST_CACHE, __TEST_ROOT } from '../__root';
import { outputJSONSync } from '@bluelovers/fs-json';
import { readFileSync } from 'fs';

const API_CACHE_PATH = join(__TEST_CACHE, 'test-cache');

const files = globSync([
	'**/*.ts',
	'!**/*.d.ts',
	'!script/**',
	'!**/__root.ts',
	'!temp*.ts',
	'!lib-helper/**',
], {
	cwd: __TEST_ROOT,
	onlyFiles: true,
	unique: true,
});

outputJSONSync(join(__TEST_CACHE, 'test-file-list.json'), files);

const seenMap = new Map<string, string[]>();
const fileTypesMap = new Map<string, Record<string, string>>();

const EXPORT_TYPE_RE = /^export\s+type\s+([A-Za-z_$][\w$]*)/;

for (const file of files)
{
	const filePath = join(__TEST_ROOT, file);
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

outputJSONSync(join(__TEST_CACHE, 'test-duplicated-types.json'), duplicatedTypes);

outputJSONSync(join(__TEST_CACHE, 'test-file-type-map.json'), Object.fromEntries(fileTypesMap));


