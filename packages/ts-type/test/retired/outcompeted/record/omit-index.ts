

export type ITSOmitIndexSignatures1<T extends Record<any, any>> = {
	[K in keyof T as string extends K ? never : number extends K ? never : K]: T[K]
};

export type ITSKnownKeys1<T extends Record<any, any>> = keyof ITSOmitIndexSignatures1<T>;

/**
 * 取得已知的鍵
 *
 * @deprecated 與 `ITSKnownKeys` 同質的另一種實作，同質競逐中最終採用 `ITSKnownKeys`
 * （定義於 `lib/helper/record/omit-index.ts`）
 *
 * @example
 * interface WithIndex {
 *   name: string;
 *   age: number;
 *   [key: string]: any;
 * }
 * type Keys = ITSKnownKeys2<WithIndex>;
 * // type Keys = "name" | "age"
 */
export type ITSKnownKeys2<T> = {
	[K in keyof T]: string extends K ? never : number extends K ? never : K
} extends { [_ in keyof T]: infer U } ? U : never;

