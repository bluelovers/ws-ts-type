# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [3.0.28](https://github.com/bluelovers/ws-ts-type/compare/ts-type@3.0.27...ts-type@3.0.28) (2026-12-12)


### BREAKING CHANGES

* **ts-type:** 重構 omit-index.ts 的型別運算邏輯



### 🐛　Bug Fixes

* **ts-type:** 重構 omit-index.ts 的型別運算邏輯 ([a5962c8](https://github.com/bluelovers/ws-ts-type/commit/a5962c8bf9acafa9890fbd8afc87e65113f4f958))


### 🚨　Tests

* **cache:** api-cache update ([7778c8d](https://github.com/bluelovers/ws-ts-type/commit/7778c8d5378a4577a88e8a500826d38a3187e7cd))


### 🛠　Build System

* **release:** ~helper/record/omit-index.ts ([be29665](https://github.com/bluelovers/ws-ts-type/commit/be296656a795b372b95344150b3b5dcba0580a02))


### ♻️　Chores

* **test:** 減少 commit 訊息摘要中顯示的檔案數量上限 ([d5e378a](https://github.com/bluelovers/ws-ts-type/commit/d5e378a7ce9bbce3e97439fbc12212ab05549a64))


## [3.0.27](https://github.com/bluelovers/ws-ts-type/compare/ts-type@3.0.26...ts-type@3.0.27) (2026-12-12)



### 📦　Code Refactoring

* **ts-type:** 優化 omit-index.ts 的型別實作邏輯 ([045ba6f](https://github.com/bluelovers/ws-ts-type/commit/045ba6fa670be2dfc6ba7c3cd3e58b72fcb311e6))


### 📚　Documentation

* **docs:** 建立已淘汰實作的存放規範與分類說明 ([0ca3cdf](https://github.com/bluelovers/ws-ts-type/commit/0ca3cdf17341f5a64a0d13604063b2fad4a415c6))


### 🚨　Tests

* **cache:** api-cache -ITSKnownKeys2 ([352b1f7](https://github.com/bluelovers/ws-ts-type/commit/352b1f77059322d9aa1c6f36c72d5aa0a5943480))


## [3.0.26](https://github.com/bluelovers/ws-ts-type/compare/ts-type@3.0.25...ts-type@3.0.26) (2026-12-12)



### 📦　Code Refactoring

* **ts-type:** 為 ITSPickExtra 與 ITSPickExtra2 增加別名 ([b026289](https://github.com/bluelovers/ws-ts-type/commit/b026289ecf4d1b8bbd1e6813acd20fa3ec9b78a9))


### 🚨　Tests

* **cache:** api-cache update ([a04267e](https://github.com/bluelovers/ws-ts-type/commit/a04267e41065f84ada2494196c92aa336192bcc2))


### 🛠　Build System

* **release:** ~type/record.ts ([8ff751c](https://github.com/bluelovers/ws-ts-type/commit/8ff751c991d7eba84dc5d6fe08180dda7e57ed58))


## [3.0.25](https://github.com/bluelovers/ws-ts-type/compare/ts-type@3.0.24...ts-type@3.0.25) (2026-12-11)



### ✨　Features

* **ts-type:** 新增類型斷言工具並優化深層映射邏輯 ([7bb9c1e](https://github.com/bluelovers/ws-ts-type/commit/7bb9c1e754354a6db9938271d6102e18d7b5e248))


### 🚨　Tests

* **cache:** api-cache ITSAssert_ExpectFalse|ITSAssert_ExpectNever|ITSAssert_ExpectTrue|ITSLogic_AssertEqual|_ITSAssert_Assert ([97af8a4](https://github.com/bluelovers/ws-ts-type/commit/97af8a4a1e7962c2d40ccfea7b9aa433a6009931))


### 🛠　Build System

* **release:** +assertion/assertion.ts|~helper/deep-map.ts|ITSAssert_ExpectFalse|ITSAssert_ExpectNever|ITSAssert_ExpectTrue... ([54bdbe4](https://github.com/bluelovers/ws-ts-type/commit/54bdbe4b75f1de9e788439b0760ec6316fd16a44))


## [3.0.24](https://github.com/bluelovers/ws-ts-type/compare/ts-type@3.0.23...ts-type@3.0.24) (2026-12-05)



### 📦　Code Refactoring

* **ts-type:** 優化發佈後的自動提交流程並新增類型測試 ([7e999ce](https://github.com/bluelovers/ws-ts-type/commit/7e999ceb21727610875de756e5681284be50e0ef))
* **ts-type:** 提取型別掃描邏輯至獨立 helper ([57975a8](https://github.com/bluelovers/ws-ts-type/commit/57975a8d53f8940cf1ead451e55549f4e9018e15))


### 🚨　Tests

* **cache:** api-cache init ([15ae644](https://github.com/bluelovers/ws-ts-type/commit/15ae644f600d2321656a6a1699e4249e819eee3b))
* **cache:** update api-cache files ([9d4c6d5](https://github.com/bluelovers/ws-ts-type/commit/9d4c6d5cf9f3009c783b80afa84d029a0b51077d))
* **cache:** update test dts ([d2abf14](https://github.com/bluelovers/ws-ts-type/commit/d2abf1479833e1cb1bea8b6ebbac7b2fa7e0620a))
* **cache:** update api-cache files ([82e1bfa](https://github.com/bluelovers/ws-ts-type/commit/82e1bfa965f3ad75c1aaf43c6245ea8a1a62c154))
* **cache:** update api-cache files ([d1dd1cc](https://github.com/bluelovers/ws-ts-type/commit/d1dd1cc6ed336071e0752bc1df138e7912cdd0bc))
* **cache:** update api-cache files ([d22fae3](https://github.com/bluelovers/ws-ts-type/commit/d22fae30d01948a232ba6cf233475f093ff10857))
* **ts-type:** 新增用於建立 API 與測試快取的腳本 ([b48d828](https://github.com/bluelovers/ws-ts-type/commit/b48d8284389a1d62d0a87bba436c270bb96b2873))


### 🛠　Build System

* **release:** update generated files ([6a0553b](https://github.com/bluelovers/ws-ts-type/commit/6a0553b11b653ffa3bfd957dca89fd67bd0e0fb4))
* **ts-type:** 引入自動化構建提交腳本以優化發佈流程 ([1f2f269](https://github.com/bluelovers/ws-ts-type/commit/1f2f269b1958ee35a140815269a43616fdefe87e))
* **ts-type:** 更新構建腳本並新增測試定義檔 ([223bb36](https://github.com/bluelovers/ws-ts-type/commit/223bb360c92c0e944f0dd21e2ca4a3e769c4c6de))
* **ts-type:** 新增 API 與測試快取自動化構建腳本 ([24e71eb](https://github.com/bluelovers/ws-ts-type/commit/24e71eb1b89703f78d1ba894b133023cc4ba4acf))


### ⚙️　Continuous Integration

* **ts-type:** 更新 AGENTS.md 並優化快取生成邏輯 ([cd07cb9](https://github.com/bluelovers/ws-ts-type/commit/cd07cb953e8c392482ca4f7b27ccca5b8ae6ccf5))


### 🔖　Miscellaneous

* . ([d30aa85](https://github.com/bluelovers/ws-ts-type/commit/d30aa85096523805ffe091f66b8a428988c723dd))
* . ([ddbf605](https://github.com/bluelovers/ws-ts-type/commit/ddbf605b3a782414e73fc5128df4e89325af7731))
* . ([86ca853](https://github.com/bluelovers/ws-ts-type/commit/86ca853a37ea2f026595fca102a51014921121f2))
* . ([b2d4347](https://github.com/bluelovers/ws-ts-type/commit/b2d4347915eabe6bc6c1abfaa3a5e0c3acd420ef))


## [3.0.23](https://github.com/bluelovers/ws-ts-type/compare/ts-type@3.0.22...ts-type@3.0.23) (2026-11-28)



### 🔖　Miscellaneous

* . ([13ec873](https://github.com/bluelovers/ws-ts-type/commit/13ec873124279a45fec669d3e2da47dd5981e396))


## [3.0.22](https://github.com/bluelovers/ws-ts-type/compare/ts-type@3.0.21...ts-type@3.0.22) (2026-11-28)



### ✨　Features

* **ts-type:** 新增 unknown 型別判斷工具 ([b0289d0](https://github.com/bluelovers/ws-ts-type/commit/b0289d0a85118582381bfdc98331fc35256baa7b))


### 📦　Code Refactoring

* **ts-type:** 重構 unknown 型別判定邏輯並建立淘汰機制 ([0ad9df0](https://github.com/bluelovers/ws-ts-type/commit/0ad9df0f7308e7e8e649cd9c36610ff3adb5ef42))


### 🛠　Build System

* update build ([ccd1982](https://github.com/bluelovers/ws-ts-type/commit/ccd198247e1ed6f7ffc99a316fbea2cdbe6af08d))
* **ts-type:** 優化建置流程並新增根目錄 index.d.ts 自動生成腳本 ([6c7c47a](https://github.com/bluelovers/ws-ts-type/commit/6c7c47a9a2980ad96d88f974350b5919732be5bb))


## [3.0.21](https://github.com/bluelovers/ws-ts-type/compare/ts-type@3.0.20...ts-type@3.0.21) (2026-11-23)



### 🔖　Miscellaneous

* . ([5773f56](https://github.com/bluelovers/ws-ts-type/commit/5773f569424457387b88987c67372f17bda9f1a2))


## [3.0.20](https://github.com/bluelovers/ws-ts-type/compare/ts-type@3.0.19...ts-type@3.0.20) (2026-11-23)


### BREAKING CHANGES

* **ts-type:** 移動



### ✨　Features

* **helper:** 擴充物件精煉工具並清理過時定義 ([cf1c4aa](https://github.com/bluelovers/ws-ts-type/commit/cf1c4aa9965ca7206b2e16cfe0366c880a6b8e48))
* **ts-type:** 新增多種類型判斷邏輯工具模組 ([ea060c6](https://github.com/bluelovers/ws-ts-type/commit/ea060c6e0f509d8600531bb93beb17d2488f24e8))
* **type:** 為屬性覆寫工具型別新增排除鍵 (Exclude) 功能 ([fa31556](https://github.com/bluelovers/ws-ts-type/commit/fa31556bc94262b8b5f38ba23c74c5368bc5bd9b))
* **type:** 新增屬性覆寫工具型別並完善映射重建邏輯 ([e457bb4](https://github.com/bluelovers/ws-ts-type/commit/e457bb4b43c89835e7af3620b2f8352bb6393399))
* **type:** 新增屬性收窄工具型別並擴充合併邏輯 ([7b4ea42](https://github.com/bluelovers/ws-ts-type/commit/7b4ea42d0d8dc07d21465b2f16441a229a873d9c))
* **type:** 新增屬性收窄工具並優化字串字面量判斷邏輯 ([8cbf8e5](https://github.com/bluelovers/ws-ts-type/commit/8cbf8e5370d078542f15406ecd2bbffe5e160ea8))


### 📦　Code Refactoring

* **logic:** 重構空物件與空 Record 判斷邏輯並優化語意 ([d60a86d](https://github.com/bluelovers/ws-ts-type/commit/d60a86d85f05f782322837580ba39ebf90c60444))
* **ts-type:** 重構字串字面量邏輯與原始類型定義 ([01de4b3](https://github.com/bluelovers/ws-ts-type/commit/01de4b340d8de64ab304f6f9fde170ec84dd895b))
* **ts-type:** 移動 ([e9cfa32](https://github.com/bluelovers/ws-ts-type/commit/e9cfa32db4fa8082849ed4dc0f7ea8b669aba505))
* **type:** 重構基礎型別定義並優化字串/數字型別安全性 ([ac4cb76](https://github.com/bluelovers/ws-ts-type/commit/ac4cb7616f0f8bf4dde01be90e401b128d41b1ab))
* **type:** 收緊 ITSRefineOverrideLooseTypeWithAllKey 的鍵約束條件 ([a6499fe](https://github.com/bluelovers/ws-ts-type/commit/a6499feeecda756edcef2434af20d8ff566a49c9))


### 📚　Documentation

* **docs:** 更新開發者文件並規範邏輯判斷型別命名規則 ([2aeb5cd](https://github.com/bluelovers/ws-ts-type/commit/2aeb5cd64195ffb6b48a5fa8efcdf369852c7cc6))


### 🚨　Tests

* **logic:** 新增空物件與空 Record 相關邏輯判斷工具 ([32e6492](https://github.com/bluelovers/ws-ts-type/commit/32e64920b57df4f23df36683a2d6f0255380f4b6))


### 🛠　Build System

* **release:** update generated files ([9072524](https://github.com/bluelovers/ws-ts-type/commit/9072524a8a9aad9298748428ee354aea410f60d2))


### 🔖　Miscellaneous

* . ([f201caf](https://github.com/bluelovers/ws-ts-type/commit/f201caffeba191cbad1293aa962ac4f3bbc94cf9))
* . ([5f88198](https://github.com/bluelovers/ws-ts-type/commit/5f8819889d881381681182b889716cf731b43b35))
* . ([4f114ef](https://github.com/bluelovers/ws-ts-type/commit/4f114efb150fc953078b81c7077052f7687243e8))


## [3.0.19](https://github.com/bluelovers/ws-ts-type/compare/ts-type@3.0.18...ts-type@3.0.19) (2026-11-06)



### ✨　Features

* **ts-type:** 新增 nullable 輔助工具與字面值保留型別 ([893a7d8](https://github.com/bluelovers/ws-ts-type/commit/893a7d8ebcc06e1f19464976e93556465ec6800d))


### 🔖　Miscellaneous

* . ([340bb86](https://github.com/bluelovers/ws-ts-type/commit/340bb868216f4b9d546aad60b73c22af8dc35ade))
* . ([817c963](https://github.com/bluelovers/ws-ts-type/commit/817c963131c35570061a7b1fbf9721c255dbf3d9))



## [3.0.18](https://github.com/bluelovers/ws-ts-type/compare/ts-type@3.0.17...ts-type@3.0.18) (2026-09-27)



### 🐛　Bug Fixes

* **string-composition:** 修正 ITSStringLiteralPrefixedRecord 泛型參數傳遞錯誤 ([4125b4e](https://github.com/bluelovers/ws-ts-type/commit/4125b4ede86a67fe334fb66479acd299fd503960))


### 🛠　Build System

* **release:** update generated files ([1cc9935](https://github.com/bluelovers/ws-ts-type/commit/1cc9935b91c928fae284cd26d3bd641793dd0119))



## [3.0.17](https://github.com/bluelovers/ws-ts-type/compare/ts-type@3.0.16...ts-type@3.0.17) (2026-09-27)


### BREAKING CHANGES

* **ts-type:** 修正字串組合工具類型的參數順序與約束



### 📦　Code Refactoring

* **ts-type:** 修正字串組合工具類型的參數順序與約束 ([b383b1c](https://github.com/bluelovers/ws-ts-type/commit/b383b1cf7be8c016fef1d9462dd1454f1552b96c))


### 🛠　Build System

* **release:** update generated files ([20fd4b6](https://github.com/bluelovers/ws-ts-type/commit/20fd4b6e062713ff8dbe1580b56b9f9a03cbb6fe))



## [3.0.16](https://github.com/bluelovers/ws-ts-type/compare/ts-type@3.0.15...ts-type@3.0.16) (2026-09-27)



### ✨　Features

* **ts-type:** 新增字串字面量組合工具類型 ([f57467d](https://github.com/bluelovers/ws-ts-type/commit/f57467de62ed6b3404388e8a620d0e2c73a4aeb2))


### 📚　Documentation

* **ts-type:** 重構聯集轉可選/必填類型的實作方式 ([27cbfb6](https://github.com/bluelovers/ws-ts-type/commit/27cbfb6886a85fc7be426189212828a6fc8baeb3))


### 🛠　Build System

* **release:** publish ([988ac2f](https://github.com/bluelovers/ws-ts-type/commit/988ac2f81a6a0d2ad797c9874c2fd25e7987749b))


### ♻️　Chores

* **package:** 更新發布後的 Git 提交訊息內容 ([2f37128](https://github.com/bluelovers/ws-ts-type/commit/2f3712864caea40047a04f72391ba92948b86ac1))



## [3.0.15](https://github.com/bluelovers/ws-ts-type/compare/ts-type@3.0.14...ts-type@3.0.15) (2026-09-25)



### ✨　Features

* **ts-type:** 新增聯集轉可選類型相關工具類型 ([28cdc58](https://github.com/bluelovers/ws-ts-type/commit/28cdc58f2553631d4f8367f5f1c981cdfec4c6ba))



## [3.0.14](https://github.com/bluelovers/ws-ts-type/compare/ts-type@3.0.13...ts-type@3.0.14) (2026-09-25)



### 🐛　Bug Fixes

* **ts-type:** 修復聯集類型扁平化後的屬性映射邏輯 ([201f812](https://github.com/bluelovers/ws-ts-type/commit/201f8120c8ce21a1655b805fd809e2bdb5120ce3))


### ✨　Features

* **ts-type:** 新增針對聯集類型的 Record 操作工具 ([cfc6f73](https://github.com/bluelovers/ws-ts-type/commit/cfc6f7328b910281a245a66a8205a454d30cf521))


### 📦　Code Refactoring

* **ts-type:** 優化類型定義結構與清理註解格式 ([d83912f](https://github.com/bluelovers/ws-ts-type/commit/d83912fcc7bd313f7af39140e8d70a951bcb8051))


### ♻️　Chores

* **build:** 將專案腳本從 yarn 遷移至 pnpm ([7e4ef6b](https://github.com/bluelovers/ws-ts-type/commit/7e4ef6b601bdc50a6202ecf0cad90dc91b0902d6))



## [3.0.13](https://github.com/bluelovers/ws-ts-type/compare/ts-type@3.0.12...ts-type@3.0.13) (2026-03-31)



### ✨　Features

* **ts-type:** add advanced key filtering and member extraction types ([bee21a9](https://github.com/bluelovers/ws-ts-type/commit/bee21a97560a9c58dc8208a90166544054fc3809))


### 🛠　Build System

* **release:** publish ([26936b2](https://github.com/bluelovers/ws-ts-type/commit/26936b2d770aaf20636d4f79e682b68314b4b926))


### 🔖　Miscellaneous

* . ([cd29157](https://github.com/bluelovers/ws-ts-type/commit/cd29157bc14de461549af02e6619185666e500f9))
* . ([6c6082f](https://github.com/bluelovers/ws-ts-type/commit/6c6082f9dbd69f86a69cda44bfa3fea3bae1d15b))



## [3.0.12](https://github.com/bluelovers/ws-ts-type/compare/ts-type@3.0.10...ts-type@3.0.12) (2026-03-28)



### 📚　Documentation

* 刪除 WebStorm CLI、MCP 文檔及對比文檔 ([261b92d](https://github.com/bluelovers/ws-ts-type/commit/261b92d41c26766282ec13c2c189836ad5083b51))
* **ts-type:** 為 ITSPickAndPartialOther 和 ITSPropertyKeyOrIndex 添加 JSDoc 註解與使用範例 ([91a189e](https://github.com/bluelovers/ws-ts-type/commit/91a189e391c029153ddfbc1656a9afa212a5ac35))


### 🛠　Build System

* **ts-type:** set `module` to `node16` in `tsconfig.check.json` ([c615a46](https://github.com/bluelovers/ws-ts-type/commit/c615a463a8552657993d698a69dbcb541b1ff4d3))


### 🔖　Miscellaneous

* . ([ac97bcd](https://github.com/bluelovers/ws-ts-type/commit/ac97bcde04dc40f354b24e29052b6f04ad7f1687))



## [3.0.11](https://github.com/bluelovers/ws-ts-type/compare/ts-type@3.0.10...ts-type@3.0.11) (2026-03-28)



### 📚　Documentation

* 刪除 WebStorm CLI、MCP 文檔及對比文檔 ([261b92d](https://github.com/bluelovers/ws-ts-type/commit/261b92d41c26766282ec13c2c189836ad5083b51))
* **ts-type:** 為 ITSPickAndPartialOther 和 ITSPropertyKeyOrIndex 添加 JSDoc 註解與使用範例 ([91a189e](https://github.com/bluelovers/ws-ts-type/commit/91a189e391c029153ddfbc1656a9afa212a5ac35))


### 🛠　Build System

* **ts-type:** set `module` to `node16` in `tsconfig.check.json` ([c615a46](https://github.com/bluelovers/ws-ts-type/commit/c615a463a8552657993d698a69dbcb541b1ff4d3))



## [3.0.10](https://github.com/bluelovers/ws-ts-type/compare/ts-type@3.0.8...ts-type@3.0.10) (2026-03-15)



### 📚　Documentation

* **ts-type:** 新增相同邏輯不同實現類型文檔並完善 JSDoc 範例 ([f0dd9d9](https://github.com/bluelovers/ws-ts-type/commit/f0dd9d91c1aa9c05c75ff1e60af978b06b97e146))


### 🔖　Miscellaneous

* . ([43bb6af](https://github.com/bluelovers/ws-ts-type/commit/43bb6afdf390a090c87bdb872e5b6f9fd9932669))



## [3.0.8](https://github.com/bluelovers/ws-ts-type/compare/ts-type@3.0.7...ts-type@3.0.8) (2026-03-07)



### 🔖　Miscellaneous

* . ([9761de3](https://github.com/bluelovers/ws-ts-type/commit/9761de3806528e767efcfa3abd48a4ff1bac54c2))



## [3.0.7](https://github.com/bluelovers/ws-ts-type/compare/ts-type@3.0.5...ts-type@3.0.7) (2026-03-07)



### ✨　Features

* **ts-type:** 添加 ITSGenerator 和 ITSAsyncGenerator 類型定義 ([efea1fc](https://github.com/bluelovers/ws-ts-type/commit/efea1fc54b48baa44231d7076f2d994da8c43701))


### 🔖　Miscellaneous

* . ([6328603](https://github.com/bluelovers/ws-ts-type/commit/6328603d30d4af3cf84aefa466f566a127adb2cb))



## [3.0.6](https://github.com/bluelovers/ws-ts-type/compare/ts-type@3.0.5...ts-type@3.0.6) (2026-03-07)



### ✨　Features

* **ts-type:** 添加 ITSGenerator 和 ITSAsyncGenerator 類型定義 ([efea1fc](https://github.com/bluelovers/ws-ts-type/commit/efea1fc54b48baa44231d7076f2d994da8c43701))



## [3.0.5](https://github.com/bluelovers/ws-ts-type/compare/ts-type@3.0.3...ts-type@3.0.5) (2026-03-07)



### 🛠　Build System

* update build ([f075107](https://github.com/bluelovers/ws-ts-type/commit/f075107fcacc46464ef1626db1a6b8b64a2796ff))


### 🔖　Miscellaneous

* . ([7c391ae](https://github.com/bluelovers/ws-ts-type/commit/7c391aebb20fae85f065ea0f9840b3842f8f083e))



## [3.0.3](https://github.com/bluelovers/ws-ts-type/compare/ts-type@3.0.2...ts-type@3.0.3) (2026-03-07)



### ✨　Features

* **ts-type:** 新增輔助類型工具 ([7a670c2](https://github.com/bluelovers/ws-ts-type/commit/7a670c236c77f8a6694299e80d5f742f13a1661f))


### 🛠　Build System

* **release:** publish ([d12a117](https://github.com/bluelovers/ws-ts-type/commit/d12a117d467df70f1f78f028a1371cee57124ca6))



## [3.0.2](https://github.com/bluelovers/ws-ts-type/compare/ts-type@3.0.1...ts-type@3.0.2) (2026-03-07)



### 📦　Code Refactoring

* **ts-type:** 移除不必要的建置工具配置與未使用的引入 ([dc65314](https://github.com/bluelovers/ws-ts-type/commit/dc65314333a9a04dfb3dd857d1617ab253dfeadc))


### 📚　Documentation

* **ts-type:** 為類型定義檔案新增雙語 JSDoc 註解 ([6969bbc](https://github.com/bluelovers/ws-ts-type/commit/6969bbcaf991b973d7e4687bfac2d8ae9ecc09ab))
* **ts-type:** add iterator and proxy type documentation ([6d93ce4](https://github.com/bluelovers/ws-ts-type/commit/6d93ce49526c0081108a639c88c7e2c119fe10f4))
* **ts-type:** add category guide to README ([26f5860](https://github.com/bluelovers/ws-ts-type/commit/26f586006064c55ef9f1fcf543e7f4c4208b39f8))
* **ts-type:** 為類型定義檔案新增雙語 JSDoc 註解 ([93836f5](https://github.com/bluelovers/ws-ts-type/commit/93836f5e3b7e3efa949a91a52702d454a62b60ab))
* **ts-type:** 更新 README 与 package.json 文档，增加双语说明 ([81d926d](https://github.com/bluelovers/ws-ts-type/commit/81d926da85ca492b6810fa20a0b574db75f4ece9))
* **ts-type:** 新增 ts-type 類型工具庫的完整文檔 ([cba3d50](https://github.com/bluelovers/ws-ts-type/commit/cba3d50752dabbb106444bf060f7d00c176014cf))
* **ts-type:** add bilingual JSDoc comments to helper and type definition files ([e96a0fd](https://github.com/bluelovers/ws-ts-type/commit/e96a0fd66457639e13d61d9a8926a64ca13b7548))
* **ts-type:** add bilingual JSDoc comments to helper types and test files ([5893036](https://github.com/bluelovers/ws-ts-type/commit/58930369f50f454595241e5573bdcc03dea4654b))
* **ts-type:** add bilingual JSDoc comments to type definitions ([8b34984](https://github.com/bluelovers/ws-ts-type/commit/8b349843c65ebf4bd3bb428119243129a07a07c8))


### 🛠　Build System

* 更新多個套件的 test 指令為 jest ([61ea53b](https://github.com/bluelovers/ws-ts-type/commit/61ea53bf15fc3ed0e216793200604ae5a52079c9))


### ♻️　Chores

* migrate from yarn to pnpm and enhance test infrastructure ([8a5daa2](https://github.com/bluelovers/ws-ts-type/commit/8a5daa2f2022eaf025c3349d4fe5dc8971f8c077))



## [3.0.1](https://github.com/bluelovers/ws-ts-type/compare/ts-type@2.1.10...ts-type@3.0.1) (2022-10-10)


### BREAKING CHANGES

* remove `unpacked` , `bluebird`
* .



### ✨　Features

* `ITSStringInferToType` ([cbc1788](https://github.com/bluelovers/ws-ts-type/commit/cbc1788d087a320d2dd837c42cd353d3a43a34f3))
* ITSPickOne ([4f056cd](https://github.com/bluelovers/ws-ts-type/commit/4f056cdf4078ac06adea3c82bd000229714039d2))
* remove `unpacked` , `bluebird` ([52247d9](https://github.com/bluelovers/ws-ts-type/commit/52247d98ca482f5d0dfe879d3c6d69936dcfa195))


### 📦　Code Refactoring

* . ([b656466](https://github.com/bluelovers/ws-ts-type/commit/b656466b216e331293acb9c77b36054cb0bd0c2b))


### 🛠　Build System

* update typescript ([eb59d89](https://github.com/bluelovers/ws-ts-type/commit/eb59d897c2888c7a45406ffcad4b9033608b0b66))


### 📌　Dependencies

* update deps ([ab5f3e4](https://github.com/bluelovers/ws-ts-type/commit/ab5f3e48da1f10ddd4445ba6dda9a0a68c5f656f))


### 🔖　Miscellaneous

* . ([6588a93](https://github.com/bluelovers/ws-ts-type/commit/6588a932156f6e44e746b3ae2452336a04833153))
* . ([4eddd02](https://github.com/bluelovers/ws-ts-type/commit/4eddd023316693edd41fda4e2c6338bc507775a6))



## [2.1.10](https://github.com/bluelovers/ws-ts-type/compare/ts-type@2.1.9...ts-type@2.1.10) (2022-08-10)


### 🐛　Bug Fixes

* fix typo { ITSToWriteableAArray => ITSToWriteableArray } ([4d2853e](https://github.com/bluelovers/ws-ts-type/commit/4d2853e71e8ce60c658d29c874f2d29e73fbaff4))


### ✨　Features

* add enum type ([cac5289](https://github.com/bluelovers/ws-ts-type/commit/cac528950fd93b631c741ebe0f73bc779e79308e))


### 🛠　Build System

* **release:** publish ([1da2b0d](https://github.com/bluelovers/ws-ts-type/commit/1da2b0d1c61f27c5a2ecce342e7bfa7fc6b20763))





## [2.1.9](https://github.com/bluelovers/ws-ts-type/compare/ts-type@2.1.8...ts-type@2.1.9) (2022-08-10)


### ✨　Features

* add ITSPascalCase , ITSCamelCase ([7d0f686](https://github.com/bluelovers/ws-ts-type/commit/7d0f686cfe85a99bac912d18c95f0fc71a7e6dc0))
* update type ([77b4883](https://github.com/bluelovers/ws-ts-type/commit/77b48836b48b2a12bf50470f07d4f8ae0bd8e582))


### 🛠　Build System

* **release:** publish ([d132c4e](https://github.com/bluelovers/ws-ts-type/commit/d132c4eba98951fb51ea592189619fbd1b9ae855))





## [2.1.8](https://github.com/bluelovers/ws-ts-type/compare/ts-type@2.1.7...ts-type@2.1.8) (2022-07-06)


### ✨　Features

* add `ITSEmptyTuple` ([03de83c](https://github.com/bluelovers/ws-ts-type/commit/03de83cdf15dec826bd5ddf5073ad7263c51f5c3))


### 🛠　Build System

* **release:** publish ([27e9f85](https://github.com/bluelovers/ws-ts-type/commit/27e9f854ebc6d23ff91d208b7bd9cd500bc096f8))





## [2.1.7](https://github.com/bluelovers/ws-ts-type/compare/ts-type@2.1.6...ts-type@2.1.7) (2022-07-05)


### ✨　Features

* **type:** add `ITSEmptyRecord` ([29ccf90](https://github.com/bluelovers/ws-ts-type/commit/29ccf909fa443aabc2f79067a1ae226c48d694b6))


### 🛠　Build System

* **release:** publish ([15ad811](https://github.com/bluelovers/ws-ts-type/commit/15ad81112b3667fb91cd5e826ec0d1b4ca52abe4))


### ♻️　Dependencies

* update deps ([49e46dc](https://github.com/bluelovers/ws-ts-type/commit/49e46dc92128d7abe34548491606ac5270104a03))





## [2.1.6](https://github.com/bluelovers/ws-ts-type/compare/ts-type@2.1.5...ts-type@2.1.6) (2022-03-12)


### 📦　Code Refactoring

* { ITSToArray => ITSToWriteableAArray } ([adda840](https://github.com/bluelovers/ws-ts-type/commit/adda8403d79c7153e7de71774bce868b318af5af))





## [2.1.5](https://github.com/bluelovers/ws-ts-type/compare/ts-type@2.1.4...ts-type@2.1.5) (2022-02-26)


### ✨　Features

* add `ITSToReadonlyArray` , `ITSToArray` ([f968c89](https://github.com/bluelovers/ws-ts-type/commit/f968c8945a2629095a1ffaa8fb3aad716c7ef374))





## [2.1.4](https://github.com/bluelovers/ws-ts-type/compare/ts-type@2.1.2...ts-type@2.1.4) (2022-01-12)


### 🔖　Miscellaneous

* . ([8105510](https://github.com/bluelovers/ws-ts-type/commit/8105510b7783a152a816a4e47bbe7b135fc683e7))





## [2.1.2](https://github.com/bluelovers/ws-ts-type/compare/ts-type@2.1.1...ts-type@2.1.2) (2021-12-04)


### ✨　Features

* type ITSValueOrArrayMaybeReadonly<T> = T | ITSArrayListMaybeReadonly<T>; ([0ae2f20](https://github.com/bluelovers/ws-ts-type/commit/0ae2f208a33a3bdccbb5e4fc13a1135d365af6cc))





## [2.1.1](https://github.com/bluelovers/ws-ts-type/compare/ts-type@2.0.3...ts-type@2.1.1) (2021-12-04)


### 🐛　Bug Fixes

* wrong typo ([2575d61](https://github.com/bluelovers/ws-ts-type/commit/2575d61db1b3606c5d3f3867d3a3b786af56e6aa))


### BREAKING CHANGE

* - { ITAndStringLiteral => ITSAndStringLiteral }
- { ITAndTypeAndStringLiteral => ITSAndTypeAndStringLiteral }





## [2.0.3](https://github.com/bluelovers/ws-ts-type/compare/ts-type@2.0.1...ts-type@2.0.3) (2021-11-28)


### ✨　Features

* add `ITSOmitIndexSignatures` ([cd93c7c](https://github.com/bluelovers/ws-ts-type/commit/cd93c7c17b4511d04feb02b4515b43a4f6f20942))


### 🔖　Miscellaneous

* . ([df353d4](https://github.com/bluelovers/ws-ts-type/commit/df353d4df2d51ee07f6ec7d626ddf92aba19fff4))





## [2.0.2](https://github.com/bluelovers/ws-ts-type/compare/ts-type@2.0.1...ts-type@2.0.2) (2021-11-28)


### ✨　Features

* add `ITSOmitIndexSignatures` ([cd93c7c](https://github.com/bluelovers/ws-ts-type/commit/cd93c7c17b4511d04feb02b4515b43a4f6f20942))





## [2.0.1](https://github.com/bluelovers/ws-ts-type/compare/ts-type@1.2.40...ts-type@2.0.1) (2021-11-20)


### 🐛　Bug Fixes

* update `PromisifyAll` ([f7762f9](https://github.com/bluelovers/ws-ts-type/commit/f7762f9c140cad8b78c21617501e8d1de4241e17))


### 📦　Code Refactoring

* split and breaking changes ([c5b8a8c](https://github.com/bluelovers/ws-ts-type/commit/c5b8a8c5b61ef0fd193878ff56dec7dbf8a2f6f2))





## [1.2.40](https://github.com/bluelovers/ws-ts-type/compare/ts-type@1.2.39...ts-type@1.2.40) (2021-08-31)


### ✨　Features

* add `ITSNumberValue` ([98d93ed](https://github.com/bluelovers/ws-ts-type/commit/98d93ed182c0cfbb1d968940b5ec6b3ca73ae32b))


### 🛠　Build System

* **release:** publish ([ecdfb1d](https://github.com/bluelovers/ws-ts-type/commit/ecdfb1d1bf45be7c42c684aa53013d5e42b43ff2))


### 🔖　Miscellaneous

* . ([c2bd5ed](https://github.com/bluelovers/ws-ts-type/commit/c2bd5ede16dddfb118ce7f819ad08b6db94ffeda))





## [1.2.39](https://github.com/bluelovers/ws-ts-type/compare/ts-type@1.2.38...ts-type@1.2.39) (2021-07-20)


### 🔖　Miscellaneous

* . ([c65df57](https://github.com/bluelovers/ws-ts-type/commit/c65df5763d3293781d1da658cf442457c2a0608d))





## [1.2.38](https://github.com/bluelovers/ws-ts-type/compare/ts-type@1.2.37...ts-type@1.2.38) (2021-07-19)


### 🛠　Build System

* **release:** publish ([40e189c](https://github.com/bluelovers/ws-ts-type/commit/40e189c1fed20a48f1eca42f65fbdb1bbe4de7fd))


### 🔖　Miscellaneous

* . ([c53bb35](https://github.com/bluelovers/ws-ts-type/commit/c53bb359f601118292cf9508d2e1bf8810464a24))





## [1.2.37](https://github.com/bluelovers/ws-ts-type/compare/ts-type@1.2.36...ts-type@1.2.37) (2021-07-19)


### 🔖　Miscellaneous

* . ([8d84847](https://github.com/bluelovers/ws-ts-type/commit/8d848475d499f4d0a4ceb1279e06e5fbd2066372))
* . ([959095d](https://github.com/bluelovers/ws-ts-type/commit/959095d32c270ebb9af84bc0ffdf6f0b3c54355a))





## [1.2.36](https://github.com/bluelovers/ws-ts-type/compare/ts-type@1.2.35...ts-type@1.2.36) (2021-07-16)


### ✨　Features

* update `ITSValueOfArray<T>` ([8b0138b](https://github.com/bluelovers/ws-ts-type/commit/8b0138b027b7ebe7ccd9df1d4989a1918b08a95f))





## [1.2.35](https://github.com/bluelovers/ws-ts-type/compare/ts-type@1.2.34...ts-type@1.2.35) (2021-06-15)


### ✨　Features

* ITSRequiredPick<T, K extends keyof T = keyof T> ([ef20549](https://github.com/bluelovers/ws-ts-type/commit/ef20549dbd3b6cf3b39ada8e28856393941fb72b))


### 🔖　Miscellaneous

* . ([113dbf0](https://github.com/bluelovers/ws-ts-type/commit/113dbf09f3eb9f62be3a1549b23477912e5a8cc4))





## [1.2.34](https://github.com/bluelovers/ws-ts-type/compare/ts-type@1.2.33...ts-type@1.2.34) (2020-09-04)


### ✨　Features

* **deps:** move `ts-toolbelt` to peer deps ([3d4ef95](https://github.com/bluelovers/ws-ts-type/commit/3d4ef95424387ce68f3e45b35bb8921d5dfdecf5))
* get readonly keys of an Object. ([41de826](https://github.com/bluelovers/ws-ts-type/commit/41de826116a5fa5c911ac32d56e71ee140622bd4))


### 🚨　Tests

* use `[@ts-expect-error](https://github.com/ts-expect-error)` ([c446116](https://github.com/bluelovers/ws-ts-type/commit/c446116adf132734fbacaf28ef8c47ca840f6ffb))


### BREAKING CHANGE

* **deps:** `ts-toolbelt` is peer deps now





## [1.2.33](https://github.com/bluelovers/ws-ts-type/compare/ts-type@1.2.32...ts-type@1.2.33) (2020-09-04)


### ✨　Features

* add type `ITSTupleKeys<T extends any[]>` ([7671f09](https://github.com/bluelovers/ws-ts-type/commit/7671f09f084df6dbe32487ca4d80b203072e365a))
* add type `ITSUnionToIntersection<U>` ([b15af47](https://github.com/bluelovers/ws-ts-type/commit/b15af473829d86d48dd57dd9d0b13765a214b683))


### ♻️　Chores

* **deps:** update deps ([4aadf65](https://github.com/bluelovers/ws-ts-type/commit/4aadf6591062a6b7574113f92e50fbb427ec4e37))





## [1.2.32](https://github.com/bluelovers/ws-ts-type/compare/ts-type@1.2.31...ts-type@1.2.32) (2020-07-31)


### ♻️　Chores

* update deps ([110fb85](https://github.com/bluelovers/ws-ts-type/commit/110fb85d385de8ee94719ed9cd29790b92592133))





## [1.2.31](https://github.com/bluelovers/ws-ts-type/compare/ts-type@1.2.30...ts-type@1.2.31) (2020-07-28)


### ✨　Features

* update type ([e9ad4f2](https://github.com/bluelovers/ws-ts-type/commit/e9ad4f24314ad4cccb61d204db1b1f981e4a4684))





## [1.2.30](https://github.com/bluelovers/ws-ts-type/compare/ts-type@1.2.29...ts-type@1.2.30) (2020-07-27)


### 🐛　Bug Fixes

* allow unknown key ([f9aeb02](https://github.com/bluelovers/ws-ts-type/commit/f9aeb02bf8cd590dcaaf140ba9a4407a01788fb3))





## [1.2.29](https://github.com/bluelovers/ws-ts-type/compare/ts-type@1.2.28...ts-type@1.2.29) (2020-07-26)


### 🔖　Miscellaneous

* . ([e802ada](https://github.com/bluelovers/ws-ts-type/commit/e802adabe96add59de31ed721dc0ccef19e4de8f))





## [1.2.28](https://github.com/bluelovers/ws-ts-type/compare/ts-type@1.2.27...ts-type@1.2.28) (2020-07-26)


### 🔖　Miscellaneous

* . ([f81ac05](https://github.com/bluelovers/ws-ts-type/commit/f81ac05622e2853dfb60a83d08743817d3322cf9))





## [1.2.27](https://github.com/bluelovers/ws-ts-type/compare/ts-type@1.2.26...ts-type@1.2.27) (2020-07-26)


### ✨　Features

* update type to interface, add simple test ([888fa10](https://github.com/bluelovers/ws-ts-type/commit/888fa10f2f492e1fe315cd42ffe7ec55d091eba7))


### BREAKING CHANGES

* omit `[k: string]`





## [1.2.26](https://github.com/bluelovers/ws-ts-type/compare/ts-type@1.2.25...ts-type@1.2.26) (2020-07-26)


### 🐛　Bug Fixes

* **record:** fix `ITSMergeBoth<T, U>` ([d74791b](https://github.com/bluelovers/ws-ts-type/commit/d74791b2bbfbfe0312b7a4089795c9108d428829))


### ✨　Features

* **record:** add `ITSKeyIsPartialOfRecord` ([4bc0f3d](https://github.com/bluelovers/ws-ts-type/commit/4bc0f3dcc5d7c918d120984774ea2e6a06ad03b7))
* add `ITSMergeBoth<T, U>` for handle https://github.com/microsoft/TypeScript/issues/35627 ([f474976](https://github.com/bluelovers/ws-ts-type/commit/f474976fe1dd2314d071300505741934ff014200))


### 🔖　Miscellaneous

* . ([1bc7728](https://github.com/bluelovers/ws-ts-type/commit/1bc7728f433ee4126f17a44c4fe024bf4e6c1603))





## [1.2.25](https://github.com/bluelovers/ws-ts-type/compare/ts-type@1.2.24...ts-type@1.2.25) (2020-07-09)


### ♻️　Chores

* add missed file to git ([7036d2b](https://github.com/bluelovers/ws-ts-type/commit/7036d2b62ad5e868efa66d15c1ae1f63df23c5fb))





## [1.2.24](https://github.com/bluelovers/ws-ts-type/compare/ts-type@1.2.23...ts-type@1.2.24) (2020-07-05)


### ♻️　Chores

* **deps:** update deps ([950081f](https://github.com/bluelovers/ws-ts-type/commit/950081fb179d2c787c234b30c8e45429408e1b98))





## [1.2.23](https://github.com/bluelovers/ws-ts-type/compare/ts-type@1.2.22...ts-type@1.2.23) (2020-06-11)

**Note:** Version bump only for package ts-type





## [1.2.22](https://github.com/bluelovers/ws-ts-type/compare/ts-type@1.2.21...ts-type@1.2.22) (2020-06-11)


### Bug Fixes

* bug of deep ([549729c](https://github.com/bluelovers/ws-ts-type/commit/549729c9ce85ff80a2d309972d470cb5af76c75c))





## [1.2.21](https://github.com/bluelovers/ws-ts-type/compare/ts-type@1.2.20...ts-type@1.2.21) (2020-06-11)


### Bug Fixes

* bug of deep ([cb5ef57](https://github.com/bluelovers/ws-ts-type/commit/cb5ef57752de1c86c2f5c878d0e81926be7aceff))





## [1.2.20](https://github.com/bluelovers/ws-ts-type/compare/ts-type@1.2.19...ts-type@1.2.20) (2020-06-11)

**Note:** Version bump only for package ts-type





## [1.2.19](https://github.com/bluelovers/ws-ts-type/compare/ts-type@1.2.18...ts-type@1.2.19) (2020-06-11)

**Note:** Version bump only for package ts-type





## [1.2.18](https://github.com/bluelovers/ws-ts-type/compare/ts-type@1.2.17...ts-type@1.2.18) (2020-06-11)


### Features

* ITSWriteableDeep ([7f9eb37](https://github.com/bluelovers/ws-ts-type/commit/7f9eb3771e20c1949bb0dc54521ee4dc807a2cf3))
* ITSWriteableDeep ([9f180ed](https://github.com/bluelovers/ws-ts-type/commit/9f180ed98bbba2a7df6564eee101bf4fc052f7cb))





## [1.2.17](https://github.com/bluelovers/ws-ts-type/compare/ts-type@1.2.16...ts-type@1.2.17) (2020-06-01)

**Note:** Version bump only for package ts-type





## [1.2.16](https://github.com/bluelovers/ws-ts-type/compare/ts-type@1.2.15...ts-type@1.2.16) (2020-05-05)


### Features

* PromiseSettledResult ([d2c0b83](https://github.com/bluelovers/ws-ts-type/commit/d2c0b837db43e454ec247875296b74153ac3a5f4))
