
/**
 * Type assertion tests
 */
export type ITSLogic_AssertEqual<T, U, Y = true, N = false> = [T] extends [U]
	? [U] extends [T]
		? Y
		: N
	: N;

/**
 * Expect error helper (by never type)
 */
export type ITSAssert_ExpectNever<T extends never> = T;

export type _ITSAssert_Assert<T extends true> = T;

/**
 * Expect true helper
 */
export type ITSAssert_ExpectTrue<T extends true> = ITSLogic_AssertEqual<T, true>;

/**
 * Expect false helper
 */
export type ITSAssert_ExpectFalse<T extends false> = ITSLogic_AssertEqual<T, false>;
