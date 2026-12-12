
/**
 * 移除索引簽名
 * Remove index signature
 *
 * 從物件類型中移除索引簽名，保留明確宣告的鍵
 * Removes index signature from object type, keeping explicitly declared keys
 *
 * @see https://stackoverflow.com/a/51956054/4563339
 *
 * @example
 * interface WithIndex {
 *   name: string;
 *   [key: string]: any;
 * }
 * type WithoutIndex = ITSOmitIndexSignatures<WithIndex>;
 * // type WithoutIndex = { name: string }
 */
export type ITSOmitIndexSignatures<T> = {
	[K in keyof T as string extends K
		? never
		: number extends K
			? never
			: symbol extends K
				? never
				: K]: T[K];
};

/**
 * 取得已知的鍵（排除索引簽名）
 * Get known keys (excluding index signature)
 *
 * @example
 * interface WithIndex {
 *   name: string;
 *   [key: string]: any;
 * }
 * type Keys = ITSKnownKeys<WithIndex>;
 * // type Keys = "name"
 */
export type ITSKnownKeys<T> = keyof ITSOmitIndexSignatures<T>;
