# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [3.0.2](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v3.0.1...v3.0.2) (2026-12-18)

### Bug Fixes

* **node:** node security update ([b04299c](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/b04299c64dd9804f04c6e49261052fc9a457f3ee))

## [3.0.1](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v3.0.0...v3.0.1) (2026-12-16)

### Bug Fixes

* **payload:** security update ([31dcb24](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/31dcb2423e13e81c32f749da9fdd0f3ab3668944))

# [3.0.0](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v2.1.1...v3.0.0) (2026-12-11)

* fix(search)!: stop exposing unverified search aggregates ([beede68](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/beede6830bab09e5eb2d40e621e5ed1581a25a75))

### BREAKING CHANGES

* Public search responses no longer return facet_counts
  or raw index totals. found now counts only verified hits on the
  returned page. Use has_next_page for pagination.

## [2.1.1](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v2.1.0...v2.1.1) (2026-12-09)

### Bug Fixes

* **payload:** update payload minimum ([0bdb7cc](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/0bdb7cca453f9116d6817dc45836397b7ebf4bc0))

# [2.1.0](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v2.0.0...v2.1.0) (2026-12-01)

### Features

* improve Typesense synchronization and search reliability ([5dae10b](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/5dae10b8efd864b4d5cd5b6f07d527524cdee0e0))

# [2.0.0](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.8.7...v2.0.0) (2026-11-30)

* fix!: enforce public search access and correct Typesense configuration ([9d65a14](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/9d65a14447ef4fa7813b775c5d67ee56e1dad180))

### Bug Fixes

* prevent ReDoS in search endpoint normalization ([0931a11](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/0931a113d06b145a242da5703a6f2b7e5f044efd))

### BREAKING CHANGES

* search results are verified against current
  public Payload documents, returned fields are restricted, and
  sorting is limited to permitted fields.

## [1.8.7](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.8.6...v1.8.7) (2026-11-25)

### Bug Fixes

* **typesense:** bump typesense version release ([1b763f1](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/1b763f1b40614db0673a52b574fea19395e010e9))

## [1.8.6](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.8.5...v1.8.6) (2026-11-25)

### Bug Fixes

* bound search pagination to prevent resource exhaustion ([24bf857](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/24bf8573408a9fa7d38df5ede97ded5374ccaec8))
* initialisation and change premissions ([ac68be2](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/ac68be23bd5eedb6dcc1cbe2b44b81eef3ea7a4b))
* invalidate search cache on document changes and deletions ([37661a7](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/37661a70a9dd9e24ae6a32cfff81b0d18ea93ea5))
* linter ([38faa52](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/38faa52bb4bd0b5efb75d7355e871a2b39207822))
* prevent draft from being indexed in Typesense ([66d8e6e](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/66d8e6e59e972149ef8fd4d37300282902a65799))
* restrict advanced search parameters to validated fields ([3e3ce66](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/3e3ce66847f37473c7ee638d0a5bfd85f2aa3dcf))
* restrict health diagnostics and prevent upstream error disclosure ([95b6dae](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/95b6dae4b2e5e11199be098a89d7bcb26486e901))

## [1.8.5](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.8.4...v1.8.5) (2026-11-24)

### Bug Fixes

* payload minimum version ([91b2731](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/91b2731a7800ce7fac4534398d651db9e9c5e2c1))

## [1.8.4](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.8.3...v1.8.4) (2026-11-21)

### Bug Fixes

* release ([9878934](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/98789346a0d258f93448bc4bf074f9c824f555b4))

## [1.8.3](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.8.2...v1.8.3) (2026-11-12)


### Bug Fixes

* **sec:** node image update upstream ([b379a4e](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/b379a4ec883b37c47dbcceaab76a54eba1db9ed4))
* **security:** node release version ([ddddd42](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/ddddd426bddafbe8a9de5cff048f4f86d4fbe9ba))

## [1.8.2](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.8.1...v1.8.2) (2026-11-11)


### Bug Fixes

* **sec:** node security update ([d75c69b](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/d75c69b8bec52756cb9bb7ad55fb4f9a188eebc6))

## [1.8.1](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.8.0...v1.8.1) (2026-11-04)


### Bug Fixes

* **sec:** bump mini payload version ([cfdcb0d](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/cfdcb0da3ec83531c9e024e7fd5b18ae178a4a62))

# [1.8.0](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.7.0...v1.8.0) (2026-11-02)


### Bug Fixes

* attach displayname and collection to results ([084b1bb](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/084b1bb6f4ba0f531f5316be25410703f0eb5377))
* **biome:** Changelog build interruption. ([975b9d6](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/975b9d67f55127f78c5b1949b93caec11cf4f0d9))
* **readme:** correct syntax error in HeadlessSearchInput example ([dc60335](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/dc603359a967fbc67becf97fb4774576ee566809))
* remove deleted documents from typesense index ([3f01ea3](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/3f01ea305f75a973045c058ce22c8fc32676e31f))
* **sec:** Node - CVE-2026-111497 ([5543cde](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/5543cde5c7859181e59585af9224d65f1ca35298))


### Features

* improve search ([9567a25](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/9567a2586c74c04f915ef261060c8126b0a09642))
* **render:** add XIcon and improve loading state handling ([4be3633](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/4be3633165911fd13122a3849879af967c3b6f12))
* **types:** enhance theme colors and spacing interfaces ([9c49173](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/9c491739e2a4bac0ea8d9d156a25ab633b90d419))

# [1.7.0](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.6.13...v1.7.0) (2026-10-11)


### Features

* **types:** add readiness and hit types, enhance search functionality ([818e970](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/818e970e6dd87ba975ded5a0f8a7b9c627c0a9e6))

## [1.6.13](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.6.12...v1.6.13) (2026-09-18)


### Bug Fixes

* **dep:** security patch payload ([ce5ab47](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/ce5ab478672e4553738f357004d8b504e509bbb6))

## [1.6.12](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.6.11...v1.6.12) (2026-07-14)


### Bug Fixes

* remove type import for React in HeadlessSearchInput and ThemeProvider components ([ff217eb](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/ff217eb22995905f78aa731e3b7d7bc3bed66de8))

## [1.6.11](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.6.10...v1.6.11) (2026-07-11)


### Bug Fixes

* remove type import for React in HeadlessSearchInput and ThemeProvider components ([a2f3334](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/a2f3334e25bc6b2f31f3a5065d5435970143e71f))

## [1.6.10](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.6.9...v1.6.10) (2026-07-11)


### Bug Fixes

* improve keyboard handling by ensuring active element is checked before determining current index ([ae66edc](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/ae66edc0c7014a7ccc22958795738da19e0dc27d))

## [1.6.9](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.6.8...v1.6.9) (2026-07-04)

### Bug Fixes

- simplify GitHub release configuration in .releaserc.json ([7cb252f](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/7cb252f3a22461529b8d6ed1dc02f829994c5b4c))

## [1.6.8](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.6.7...v1.6.8) (2026-07-04)

### Bug Fixes

- github actions ([8c48367](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/8c483675b99ea47ce2f375657b6db673c62c5213))

## [1.6.7](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.6.6...v1.6.7) (2026-07-01)

### Performance Improvements

- update devDependencies to latest versions in package.json and pnpm-lock.yaml ([bae49a6](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/bae49a6926a4ddc9290016af4f914f385e919ca5))

## [1.6.6](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.6.5...v1.6.6) (2026-05-26)

### Performance Improvements

- trigger patch release ([89be9ab](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/89be9ab48bee42b1a3fa413b3df7b2bda64d0377))

## [1.6.5](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.6.4...v1.6.5) (2026-05-22)

### Bug Fixes

- consolidate React import statement in ThemeProvider component ([259acf0](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/259acf0809c1f9261cc042bc36bcce810cf1baa6))
- update import statements to consolidate React import and adjust linter settings ([cb59a1a](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/cb59a1ad829c8c82bebfe7130e440ec2830fec38))

## [1.6.4](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.6.3...v1.6.4) (2026-05-22)

### Bug Fixes

- release pipeline and update packages ([bd62041](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/bd62041db67fffe9a7323254c13c50e59dba7c5b))
- update copyright information and author name in documentation files ([0d18ec3](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/0d18ec3e8e6f22e3af87d877bf6d22682c4815e5))
- update imports to use type-only imports and enhance linter rules ([1ca1384](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/1ca13840b4790a55cd999289cace4a3540544755))

## [1.6.3](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.6.2...v1.6.3) (2026-04-28)

### Bug Fixes

- **release:** update branch name from 'development' to 'dev' ([bcf2c60](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/bcf2c6047a08a780b6884583068d55b8fcfdc0b0))

## [1.6.2](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.6.1...v1.6.2) (2026-04-22)

### Bug Fixes

- **ci:** correct semantic-release plugin configuration ([06b836d](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/06b836d21b2b236fd2718e746820e2098a0b0100))

## [1.6.1](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.6.0...v1.6.1) (2026-04-21)

### Bug Fixes

- **axios:** upstream axios dep pinning ([ef51a43](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/ef51a431a77c2a010366cb8739847d44b5b2ac43))

# [1.6.0](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.5.5...v1.6.0) (2026-04-19)

### Bug Fixes

- **release:** trigger patch release ([c288d1c](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/c288d1c8f4d3789e70712946d07625b610c884b7))


### Features

- **typesense:** pin version upstream axios ([b0988c6](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/b0988c6bbb93227680f9594ab2fe65a7557a5040))

## [1.5.5](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.5.4...v1.5.5) (2026-03-29)

### Bug Fixes

- improve type checking in syncExistingDocuments and update tsconfig settings ([d2bb912](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/d2bb9124b2601e8c4c51e2419c7c151533959c8f))

## [1.5.4](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.5.3...v1.5.4) (2026-03-29)

### Bug Fixes

- initialization doesn't happen when 'id' is type 'number' ([babde32](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/babde329b97e47200b9904736637bbf9a017301f)), closes [#59](https://github.com/rubix-studios-pty-ltd/payload-typesense/issues/59)

## [1.5.3](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.5.2...v1.5.3) (2026-03-29)

### Bug Fixes

- all rich text fields that appear in searchFields should be extractText()'d ([6d272e0](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/6d272e08358e3dc824fc310e554296635f178ed2)), closes [#57](https://github.com/rubix-studios-pty-ltd/payload-typesense/issues/57)

## [1.5.2](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.5.1...v1.5.2) (2026-03-23)

### Bug Fixes

- **release:** raise minimum dependancies to ensure security ([2ff5140](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/2ff5140d34a6a93e2020f297c784ba9f951e8c51))

## [1.5.1](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.5.0...v1.5.1) (2026-02-19)

### Bug Fixes

- update biome.json schema version and format package.json files array ([c28e39b](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/c28e39b3741d220701168a932ebdc1e6e4ee73d6))
- update biome.json to ignore specific directories and upgrade dependencies in pnpm-lock.yaml ([9e741eb](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/9e741eb62f6ceba6f2450d093813d9bfc85b3517))
- update payload and related dependencies to latest versions ([4618e5f](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/4618e5faa9ea06001872ff908cbee068d1f71688))

# [1.5.0](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.4.3...v1.5.0) (2026-02-13)

### Bug Fixes

- force CVE-2026-23864 coverage. ([0c74ff8](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/0c74ff84e74fb62080d846602ff0dcbd3bcba330))


### Features

- update .gitignore and upgrade dependencies ([ee11af3](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/ee11af30ef51a23a7dae61d52887b6956563c427))

## [1.4.3](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.4.2...v1.4.3) (2026-02-06)

### Bug Fixes

- **deps:** raise Next.js peer minimums to patched versions (CVE) ([a94a318](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/a94a318ac7fc18fe75f2897baaa892702733533f))

## [1.4.2](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.4.1...v1.4.2) (2026-01-30)

### Bug Fixes

- update @biomejs/biome to version 2.3.13 in package.json and pnpm-lock.yaml ([0ada17d](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/0ada17d5cdb4f70d76d6a52cb498b8df0100b319))
- update biome schema version to 2.3.13 and bump pnpm version to 10.28.2 ([e70504b](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/e70504b95f3f599d67f2f39b346644f81b92bd4a))
- update package.json and pnpm-lock.yaml for @types/react, axios, and undici versions ([8cfeb8d](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/8cfeb8de2aaf248217e7c0a8f55a2cc17305be2c))

## [1.4.1](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.4.0...v1.4.1) (2026-01-26)

### Bug Fixes

- force push for undici ([4e3ec4b](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/4e3ec4bd7770cd9876be483b4c15252f7a411e73))

# [1.4.0](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.3.3...v1.4.0) (2026-01-24)

### Features

- force minor release ([3f54425](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/3f544258f6d919b671862913239b6a22e600703b))

## [1.3.3](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.3.2...v1.3.3) (2026-01-18)

### Bug Fixes

- prevent upsert of undefined document in syncDocumentToTypesense ([6f06871](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/6f06871c7f242baace30b58dd40e13794a66603e))
- streamline document mapping and connection validation in Typesense integration ([52d0ca1](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/52d0ca140124199e5622888ab96e33949ee7615d))

## [1.3.2](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.3.1...v1.3.2) (2026-01-17)

### Bug Fixes

- simplify connection check in initializeTypesense by removing warning log ([c3a1b6f](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/c3a1b6f3f6a953bf4751411240a228f3896322f8))

## [1.3.1](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.3.0...v1.3.1) (2026-01-17)

### Bug Fixes

- remove 'id' field from baseFields in mapCollectionToTypesense ([888133f](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/888133f23a98000c41896108d157a2fb6a52e544))
- remove comment about excluding 'id' field from baseFields in mapCollectionToTypesense ([8fbb8ac](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/8fbb8accc5b88df78144ffeaba54d03bdd5cb4c7))

# [1.3.0](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.2.4...v1.3.0) (2026-01-17)

### Bug Fixes

- update cache key assignment in getAllCollections for improved caching ([ed8cd95](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/ed8cd95c4e71f7af5c28a7c89a315dba441e0acd))
- update key assignment in HeadlessSearchInput and refine document type in SearchResult ([9de2b88](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/9de2b88b9f82aeb3df19de9ccf264f001b3e78d1))


### Features

- add support for filtering by collections in search functionality ([275bc48](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/275bc48ea0d66c008046c720667c3d9a3d6e870b))
- add vector search functionality with API and UI support ([86db6cd](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/86db6cdaa3ee66f6c59ff26c12d55da9685a17f2))
- enhance README and implement vector search capabilities with improved caching and request handling ([3811bec](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/3811bece2b493fd23d490d56db862e37c9145148))
- fix search result count and improve code quality ([8851099](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/885109956da20c4c51c6e9b3bfcfc15e6e88fe77))

## [1.2.4](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.2.3...v1.2.4) (2026-01-15)

### Bug Fixes

- update @types/node dependency to version 25.0.9 ([77e8cd1](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/77e8cd145b18cd0973ac53f13a95b197d5d9d14d))
- update node engine version to support 24.x and 25.x ([876a02d](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/876a02df61c9bac4abd2af47ab8000a636cb8bdf))
- update prettier to version 3.8.0 and adjust node engine requirement ([bc28deb](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/bc28deb6f00d192cb3551a80ceed29731eba7887))

## [1.2.3](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.2.2...v1.2.3) (2026-01-14)

### Bug Fixes

- update payload dependency to version 3.70.0 ([5199172](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/5199172baf14571a97aa5fd79517869f3899eb69))

## [1.2.2](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.2.1...v1.2.2) (2026-01-04)

### Bug Fixes

- update copyright year for Rubix Studios in LICENSE ([ce1033b](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/ce1033b61cc31ff6de2d008ab56b03f9fcd02ac8))
- update packageManager to pnpm@10.26.2 ([2b223cd](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/2b223cda9c36910d928a5642117504df182e8827))
- update packageManager to pnpm@10.27.0 ([a388306](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/a3883069a9ed53b2789aae8a28622eaa33d8f841))
- update zod dependency to version 4.3.5 ([eacc490](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/eacc4903bc530614019d5cfaa1c4aa6b20b9a88b))

## [1.2.1](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.2.0...v1.2.1) (2025-12-04)

### Bug Fixes

- **security:** update prettier to version 3.7.4 and other dependencies ([932ffce](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/932ffceeec291bde0da116e3c01a76d4bd322a94))

# [1.2.0](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.1.8...v1.2.0) (2025-11-30)

### Features

- **sync:** implement pagination and configurable sync limit for document synchronization ([ccfe345](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/ccfe345392e4bd67b66c66a4562988118b53aded))

## [1.1.8](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.1.7...v1.1.8) (2025-11-30)

### Bug Fixes

- **search:** trigger release with cleaned HeadlessSearchInput structure ([3cdd668](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/3cdd6686103d9fd262ca25267e2dfc9911cd1238))

## [1.1.7](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.1.6...v1.1.7) (2025-11-29)

### Bug Fixes

- remove unused semantic-release dependencies from package.json and pnpm-lock.yaml ([95a3668](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/95a36680b4fb2c4707e2edfa137af4c0f9055abc))
- update devDependencies in package.json and pnpm-lock.yaml to use caret (^) for versioning ([28f7cd4](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/28f7cd4c3c4a687d30ac6b8985baa4c20371465f))

## [1.1.6](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.1.5...v1.1.6) (2025-11-29)

### Bug Fixes

- add npm upgrade step for OIDC compatibility in release workflow ([9e0cb5e](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/9e0cb5e30728ed2ef21a56a14617e396b2ed4b8c))

## [1.1.5](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.1.4...v1.1.5) (2025-11-29)

### Bug Fixes

- update release workflow for improved npm provenance handling ([60002af](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/60002afcc94586626ec6e50cde18b8be1163904b))

## [1.1.4](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.1.3...v1.1.4) (2025-11-29)

### Bug Fixes

- update @types/react and related dependencies to latest versions ([ab5be3d](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/ab5be3d559115554f96b0f898a85b12d95d04220))
- update packageManager version to pnpm@10.24.0 ([ce8bab3](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/ce8bab3f2be76db2330ab1086f8e1df7318322aa))
- update payload and prettier to latest versions ([8fe0805](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/8fe08052389506ec15ef3718725909cfc0fc2f6f))
- update release workflow and configuration for npm provenance ([f80ad51](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/f80ad51d9a921ac2241ecf705df89e5fee70f4e2))

## [1.1.3](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.1.2...v1.1.3) (2025-11-16)

### Bug Fixes

- enable '@typescript-eslint/unbound-method' rule in ESLint configuration ([f5b19f2](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/f5b19f279e8de2d587bd4fbed2aeba442edee7fa))

## [1.1.2](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.1.1...v1.1.2) (2025-11-16)

### Bug Fixes

- enforce required fields in BaseDocument interface and improve document filtering in syncExistingDocuments function ([0f78a1d](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/0f78a1da2c49791d4315515e06e063b6e7bcb156))
- improve type checking for document ID in delete hook ([5b0b475](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/5b0b4756069fa9fea87c7369e4b25832163a2117))
- simplify null check for document fields in mapToTypesense function ([a41783a](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/a41783a85a7cf5a8ab52f01b3c4ea05c2cd988ba))

## [1.1.1](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.1.0...v1.1.1) (2025-10-31)

### Bug Fixes

- force release ([d3351b3](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/d3351b3b19754f357a4b7937f2cf993d600381a3))

# [1.1.0](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.0.11...v1.1.0) (2025-10-10)

### Bug Fixes

- increase padding in HeadlessSearchInput component for better layout ([8d6305a](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/8d6305ad301e4e8a372ef3aad58dbe998c926fca))
- update eslint-config version references for consistency ([4fd2fe6](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/4fd2fe69031e5eff6ed1b0beadc476ed9b73d5ba))


### Features

- enhance functionality and improve performance ([5aee198](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/5aee198aa5a6163f9c99cb8ad2159150df954acc))

## [1.0.11](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.0.10...v1.0.11) (2025-10-04)

### Bug Fixes

- restore renderDate and renderMatchPercentage props in HeadlessSearchInputProps interface ([59ad62e](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/59ad62ec77e6560311b8513181a3b7fd09a60986))

## [1.0.10](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.0.9...v1.0.10) (2025-10-02)

### Bug Fixes

- remove 'dist/**' from release assets in semantic release configuration ([117e43f](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/117e43f0a858daba3c1389e3fa591e6889fb6f25))

## [1.0.9](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.0.8...v1.0.9) (2025-10-02)

### Bug Fixes

- move pnpm install step to before the build process in release workflow ([0fa6c88](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/0fa6c88276f4a92802d29467964d364c5b76d23a))
- rename 'dev' branch to 'development' and update release assets ([d8df879](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/d8df8795babf261dc29b0dadde722c0a9c68975c))

## [1.0.8](https://github.com/rubix-studios-pty-ltd/payload-typesense/compare/v1.0.7...v1.0.8) (2025-10-02)

### Bug Fixes

- update email link in security policy for reporting vulnerabilities ([e00c2a4](https://github.com/rubix-studios-pty-ltd/payload-typesense/commit/e00c2a4e03c1801aec3b67cd7aef0e0b928cd5c4))
