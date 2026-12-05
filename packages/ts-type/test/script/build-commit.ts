
import { crossSpawnGitAsync } from '@git-lazy/spawn';
import { globSync } from 'fast-glob';
import { createHash } from 'crypto';
import { existsSync, readFileSync } from 'fs';
import { join } from 'path';
import { __ROOT, __TEST_CACHE } from '../__root';
import { outputJSONSync } from '@bluelovers/fs-json';

const API_TYPE_MAP_PATH = join(__TEST_CACHE, 'api-file-type-map.json');
const MESSAGE_CACHE_PATH = join(__TEST_CACHE, 'commit-message-cache.json');
const LIB_PATH = join(__ROOT, 'lib');

/** 訊息項目（subject 與 body 的 files）最多顯示前 N 項並以 `...` 省略，避免過度瑣碎 */
const SUBJECT_MAX_ITEMS = 5;

interface ICommitMessageCache {
	apiTypes?: string[];
	libFiles?: Record<string, string>;
}

interface IApiTypeDiff {
	added: string[];
	removed: string[];
}

interface ILibFileDiff {
	added: string[];
	removed: string[];
	modified: string[];
}

function hashLibFiles(): Record<string, string>
{
	/** 只追蹤 `.ts` 來源檔（排除編譯產物 `.d.ts` / `.js`），訊息反映來源變動而非生成噪音 */
	const files = globSync([
		'**/*.ts',
		'!**/*.d.ts',
	], {
		cwd: LIB_PATH,
		onlyFiles: true,
		unique: true,
	}).sort();

	const libFiles: Record<string, string> = {};

	for (const file of files)
	{
		libFiles[file] = createHash('sha1').update(readFileSync(join(LIB_PATH, file))).digest('hex');
	}

	return libFiles;
}

function formatSubjectParts(parts: string[]): string
{
	return parts.length > SUBJECT_MAX_ITEMS
		? `${parts.slice(0, SUBJECT_MAX_ITEMS).join('|')}...`
		: parts.join('|');
}

function buildApiTypeDiff(currentTypes: string[], oldApiTypes: string[]): IApiTypeDiff
{
	const currentTypeSet = new Set(currentTypes);
	const oldTypeSet = new Set(oldApiTypes);

	return {
		added: currentTypes.filter(typeName => !oldTypeSet.has(typeName)),
		removed: oldApiTypes.filter(typeName => !currentTypeSet.has(typeName)),
	};
}

function buildLibFileDiff(currentLibFiles: Record<string, string>, oldLibFiles: Record<string, string>): ILibFileDiff
{
	const currentFiles = Object.keys(currentLibFiles).sort();
	const currentFileSet = new Set(currentFiles);

	return {
		added: currentFiles.filter(file => !(file in oldLibFiles)),
		removed: Object.keys(oldLibFiles).filter(file => !currentFileSet.has(file)).sort(),
		modified: currentFiles.filter(file => file in oldLibFiles && oldLibFiles[file] !== currentLibFiles[file]),
	};
}

(async () =>
{
	const mode = process.argv[2];

	if (mode !== 'index' && mode !== 'api-cache')
	{
		throw new Error(`build-commit: unknown mode "${mode}", expected "index" or "api-cache"`);
	}

	const apiFileTypeMap: Record<string, Record<string, string>> = JSON.parse(readFileSync(API_TYPE_MAP_PATH, 'utf-8'));

	const currentTypes = [
		...new Set(Object.values(apiFileTypeMap).flatMap(types => Object.keys(types))),
	].sort();

	const currentLibFiles = hashLibFiles();

	/**
	 * 初始化（基線快取尚未建立）時以獨立訊息表示，不列出全部差異，
	 * 避免首輪 commit 訊息塞滿內容；其餘讀取錯誤（編碼、結構異常）必須中斷，
	 * 否則會把全部變動誤判為新增，產出錯誤的 commit 訊息
	 */
	const isBaselineInitialized = existsSync(MESSAGE_CACHE_PATH);

	const oldCache: ICommitMessageCache = isBaselineInitialized
		? JSON.parse(readFileSync(MESSAGE_CACHE_PATH, 'utf-8'))
		: {};

	const typeDiff = buildApiTypeDiff(currentTypes, oldCache.apiTypes ?? []);
	const libFileDiff = buildLibFileDiff(currentLibFiles, oldCache.libFiles ?? {});

	const typeParts = [
		...typeDiff.added,
		...typeDiff.removed.map(typeName => `-${typeName}`),
	];

	const fileParts = [
		...libFileDiff.added.map(file => `+${file}`),
		...libFileDiff.modified.map(file => `~${file}`),
		...libFileDiff.removed.map(file => `-${file}`),
	];

	if (mode === 'index')
	{
		/**
		 * 訊息合併列出 lib `.ts` 來源檔差異（新增 `+`、修改 `~`、移除 `-`）與型別增刪，
		 * subject 只保留前 N 項，body 依 files / types 分組列出完整清單（files 同樣最多 N 項）
		 */
		const mergedParts = [
			...fileParts,
			...typeParts,
		];

		const subject = isBaselineInitialized
			? `build(release): ${mergedParts.length > 0 ? formatSubjectParts(mergedParts) : 'update lib'}`
			: `build(release): init lib`;

		const bodyLines: string[] = [];

		if (isBaselineInitialized && fileParts.length > 0)
		{
			bodyLines.push(`files: ${formatSubjectParts(fileParts)}`);
		}

		if (isBaselineInitialized && typeParts.length > 0)
		{
			bodyLines.push(`types: ${typeParts.join('|')}`);
		}

		console.log(bodyLines.length > 0 ? `${subject}\n\n${bodyLines.join('\n')}` : subject);

		await crossSpawnGitAsync('git', [
			`add`,
			`./lib`,
		], {
			cwd: __ROOT,
			stdio: 'inherit',
		});

		await crossSpawnGitAsync('git', [
			`commit`,
			`-m`,
			subject,
			...(bodyLines.length > 0 ? [`-m`, bodyLines.join('\n')] : []),
			`--`,
			`./lib/index.d.ts`,
			`./lib`,
		], {
			cwd: __ROOT,
			stdio: 'inherit',
			throwError: false,
		});

		return;
	}

	/**
	 * api-cache 訊息只列型別增刪；基線在此更新，
	 * 讓下一輪 index 與 api-cache 都從同一起點比對
	 */
	outputJSONSync(MESSAGE_CACHE_PATH, {
		apiTypes: currentTypes,
		libFiles: currentLibFiles,
	});

	const subject = isBaselineInitialized
		? `test(cache): api-cache ${typeParts.length > 0 ? formatSubjectParts(typeParts) : 'update'}`
		: `test(cache): api-cache init`;

	const bodyLines: string[] = [];

	if (isBaselineInitialized && typeParts.length > 0)
	{
		bodyLines.push(`types: ${typeParts.join('|')}`);
	}

	console.log(bodyLines.length > 0 ? `${subject}\n\n${bodyLines.join('\n')}` : subject);

	await crossSpawnGitAsync('git', [
		`add`,
		`./test/cache`,
	], {
		cwd: __ROOT,
		stdio: 'inherit',
	});

	await crossSpawnGitAsync('git', [
		`commit`,
		`-m`,
		subject,
		...(bodyLines.length > 0 ? [`-m`, bodyLines.join('\n')] : []),
		`--`,
		`./test/cache`,
	], {
		cwd: __ROOT,
		stdio: 'inherit',
		throwError: false,
	});

})();
