
import { globSync } from "fast-glob";
import { join } from 'path';
import { __ROOT, __TEST_CACHE, __TEST_ROOT } from '../__root';
import { outputJSONSync } from '@bluelovers/fs-json';
import { readFileSync } from 'fs';
import { buildTypeFilesMap, collectDuplicatedExportTypes, findReferencedTypes, scanExportTypes } from '../lib-helper/scan-export-types';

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

const apiFileTypeMap: Record<string, Record<string, string>> = JSON.parse(readFileSync(join(__TEST_CACHE, 'api-file-type-map.json'), 'utf-8'));

const libTypeFilesMap = buildTypeFilesMap(apiFileTypeMap);

const referencedByFile: Record<string, Record<string, string[]>> = {};
const referencedByType: Record<string, string[]> = {};

const { seenMap, fileTypesMap } = scanExportTypes({
	rootPath: __TEST_ROOT,
	files,
	cachePath: API_CACHE_PATH,
	collectFileExtra: ({ file, content }) =>
	{
		const referencedTypes = findReferencedTypes(content, libTypeFilesMap);

		for (const typeName of Object.keys(referencedTypes))
		{
			const referencingFiles = referencedByType[typeName];

			if (referencingFiles)
			{
				referencingFiles.push(file);
			}
			else
			{
				referencedByType[typeName] = [file];
			}
		}

		referencedByFile[file] = referencedTypes;

		return {
			references: referencedTypes,
		};
	},
});

outputJSONSync(join(__TEST_CACHE, 'test-duplicated-types.json'), collectDuplicatedExportTypes(seenMap));

outputJSONSync(join(__TEST_CACHE, 'test-file-type-map.json'), Object.fromEntries(fileTypesMap));

outputJSONSync(join(__TEST_CACHE, 'test-lib-references.json'), {
	referencedByFile,
	referencedByType,
});


