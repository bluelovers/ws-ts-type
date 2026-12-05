
import { globSync } from "fast-glob";
import { join } from 'path';
import { existsSync, readFileSync } from 'fs';
import { __ROOT, __TEST_CACHE } from '../__root';
import { outputJSONSync } from '@bluelovers/fs-json';
import {
	buildTypeFilesMap,
	collectDuplicatedExportTypes,
	findReferencedTypes,
	scanExportTypes,
	type IScanExportTypesOptions,
} from '../lib-helper/scan-export-types';

const API_CACHE_PATH = join(__TEST_CACHE, 'api-cache');
const LIB_PATH = join(__ROOT, 'lib');
const API_TYPE_MAP_PATH = join(__TEST_CACHE, 'api-file-type-map.json');

const files = globSync([
	'**/*.ts',
	'!**/*.d.ts',
], {
	cwd: LIB_PATH,
	onlyFiles: true,
	unique: true,
});

outputJSONSync(join(__TEST_CACHE, 'api-file-list.json'), files);

const previousApiFileTypeMap: Record<string, Record<string, string>> | null = existsSync(API_TYPE_MAP_PATH)
	? JSON.parse(readFileSync(API_TYPE_MAP_PATH, 'utf-8'))
	: null;

const scanOptions: IScanExportTypesOptions = {
	rootPath: LIB_PATH,
	files,
	cachePath: API_CACHE_PATH,
};

/**
 * 引用紀錄 (References) 以「上一次建立的 api-file-type-map.json」為比對來源，
 * 快取建立後若 lib 已變動，紀錄會有時間差，不一定會是最新狀態；
 * 因此僅在快取已存在時才輸出 references 欄位。
 */
if (previousApiFileTypeMap)
{
	const typeFilesMap = buildTypeFilesMap(previousApiFileTypeMap);

	scanOptions.collectFileExtra = ({ file, content }) => ({
		references: findReferencedTypes(content, typeFilesMap, file),
	});
}

const { seenMap, fileTypesMap } = scanExportTypes(scanOptions);

outputJSONSync(join(__TEST_CACHE, 'api-duplicated-types.json'), collectDuplicatedExportTypes(seenMap));

outputJSONSync(join(__TEST_CACHE, 'api-file-type-map.json'), Object.fromEntries(fileTypesMap));


