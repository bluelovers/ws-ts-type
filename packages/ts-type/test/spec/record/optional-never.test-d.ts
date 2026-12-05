import { expectAssignable, expectNotAssignable } from 'tsd';
import { ITSPickAndNeverOther, ITSNeverWith } from '../../../lib/index';

interface IUser
{
	name: string
	age: number
	email: string
}

type IWithNamed = ITSPickAndNeverOther<IUser, 'name'>;
type IWithoutAge = ITSNeverWith<IUser, 'age'>;

/**
 * 保留鍵之外全部省略：其餘鍵收斂為 never，僅能省略
 */
expectAssignable<IWithNamed>({ name: 'a' });

/**
 * 其餘鍵指定實際值即失敗，且保留鍵缺漏時不成立
 */
expectNotAssignable<IWithNamed>({ name: 'a', age: 18 });
expectNotAssignable<IWithNamed>({ name: 'a', email: 'a@b.c' });
expectNotAssignable<IWithNamed>({ age: 18 });

/**
 * 指定鍵收斂為 never，其餘鍵保留原樣且仍為必選
 */
expectAssignable<IWithoutAge>({ name: 'a', email: 'a@b.c' });
expectNotAssignable<IWithoutAge>({ name: 'a', email: 'a@b.c', age: 18 });
expectNotAssignable<IWithoutAge>({ email: 'a@b.c' });

/**
 * V 可指定為其他禁止值型別（如 void）
 */
type IWithNamedVoid = ITSPickAndNeverOther<IUser, 'name', void>;
expectAssignable<IWithNamedVoid>({ name: 'a', age: void 0 as void });
expectNotAssignable<IWithNamedVoid>({ name: 'a', age: 18 });

type IWithoutAgeVoid = ITSNeverWith<IUser, 'age', void>;
expectAssignable<IWithoutAgeVoid>({ name: 'a', email: 'a@b.c', age: void 0 as void });
expectNotAssignable<IWithoutAgeVoid>({ name: 'a', email: 'a@b.c', age: 18 });

/**
 * K 為 never 時原樣回傳 T
 */
const user: IUser = { name: 'a', age: 1, email: 'a@b.c' };
expectAssignable<ITSNeverWith<IUser, never>>(user);
expectAssignable<IUser>(user as ITSNeverWith<IUser, never>);
