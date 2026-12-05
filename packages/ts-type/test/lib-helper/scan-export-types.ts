
import { join } from 'path';
import { readFileSync } from 'fs';
import { outputJSONSync } from '@bluelovers/fs-json';

export interface IScanExportTypesFileArgs {
	file: string;
	content: string;
	type: Record<string, string>;
}

export interface IScanExportTypesOptions {
	rootPath: string;
	files: string[];
	cachePath: string;
	collectFileExtra?: (args: IScanExportTypesFileArgs) => Record<string, unknown> | null | undefined;
}

export interface IScanExportTypesResult {
	seenMap: Map<string, string[]>;
	fileTypesMap: Map<string, Record<string, string>>;
}

const EXPORT_TYPE_RE = /^export\s+type\s+([A-Za-z_$][\w$]*)/;

const IDENTIFIER_ESCAPE_RE = /[.*+?^${}()|[\]\\]/g;

export function scanExportTypes(options: IScanExportTypesOptions): IScanExportTypesResult
{
	const { rootPath, files, cachePath, collectFileExtra } = options;

	const seenMap = new Map<string, string[]>();
	const fileTypesMap = new Map<string, Record<string, string>>();

	for (const file of files)
	{
		const content = readFileSync(join(rootPath, file), 'utf-8');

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

		const extra = collectFileExtra?.({ file, content, type }) ?? {};

		outputJSONSync(join(cachePath, file + '.json'), {
			type,
			...extra,
		});

		fileTypesMap.set(file, type);
	}

	return { seenMap, fileTypesMap };
}

export function collectDuplicatedExportTypes(seenMap: Map<string, string[]>): Record<string, string[]>
{
	const duplicatedTypes: Record<string, string[]> = {};

	for (const [typeName, seenFiles] of seenMap)
	{
		if (seenFiles.length > 1)
		{
			duplicatedTypes[typeName] = seenFiles;
		}
	}

	return duplicatedTypes;
}

export function containsIdentifier(content: string, identifier: string): boolean
{
	const escaped = identifier.replace(IDENTIFIER_ESCAPE_RE, '\\$&');

	return new RegExp(`(?<![\\w$])${escaped}(?![\\w$])`).test(content);
}
