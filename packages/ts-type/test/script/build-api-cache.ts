
import { globSync } from "fast-glob";
import { join } from 'path';
import { __ROOT, __TEST_CACHE } from '../__root';
import { outputJSONSync } from '@bluelovers/fs-json';
import { collectDuplicatedExportTypes, scanExportTypes } from '../lib-helper/scan-export-types';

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

const { seenMap, fileTypesMap } = scanExportTypes({
	rootPath: LIB_PATH,
	files,
	cachePath: API_CACHE_PATH,
});

outputJSONSync(join(__TEST_CACHE, 'api-duplicated-types.json'), collectDuplicatedExportTypes(seenMap));

outputJSONSync(join(__TEST_CACHE, 'api-file-type-map.json'), Object.fromEntries(fileTypesMap));


