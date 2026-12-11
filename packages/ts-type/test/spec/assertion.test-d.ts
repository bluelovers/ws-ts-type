import { ITSLogic_AssertEqual, ITSAssert_ExpectNever, _ITSAssert_Assert, ITSAssert_ExpectTrue } from '../../lib/assertion/assertion';

type Test1 = ITSLogic_AssertEqual<string, string>; // true
type Test2 = ITSLogic_AssertEqual<string, number>; // false
type Test3 = ITSLogic_AssertEqual<string | number, string>; // false

type Test4 = ITSLogic_AssertEqual<string, number>; // false

// @ts-expect-error
type ShouldError = ITSAssert_ExpectNever<Test4>;

// @ts-expect-error
type ShouldError2 = ITSAssert_ExpectNever<any>;

// @ts-expect-error
type ShouldError3 = ITSAssert_ExpectNever<unknown>;

type NotWrokWhenNever = ITSAssert_ExpectNever<never>;


// ✅ 通過
// @ts-expect-error
type _case1 = ITSAssert_ExpectNever<ITSAssert_ExpectTrue<true>>;
// @ts-expect-error
type _case1_1 = ITSAssert_ExpectNever<true>;

// ❌ 報錯：Type 'false' does not satisfy the constraint 'true'.
// @ts-expect-error
type _case2 = ITSAssert_ExpectTrue<false>;

// ❌ 報錯：Type 'boolean' does not satisfy the constraint 'true'.
// @ts-expect-error
type _case3 = ITSAssert_ExpectTrue<boolean>;

