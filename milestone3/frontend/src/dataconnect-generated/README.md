# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `example`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

**If you're looking for the `React README`, you can find it at [`dataconnect-generated/react/README.md`](./react/README.md)**

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*GetUser*](#getuser)
  - [*ListThemeConfigs*](#listthemeconfigs)
  - [*ListVibeCategories*](#listvibecategories)
  - [*ListTrackers*](#listtrackers)
  - [*ListEntries*](#listentries)
  - [*ListAchievements*](#listachievements)
- [**Mutations**](#mutations)
  - [*CreateUser*](#createuser)
  - [*UpdateUser*](#updateuser)
  - [*CreateThemeConfig*](#createthemeconfig)
  - [*DeleteThemeConfig*](#deletethemeconfig)
  - [*CreateVibeCategory*](#createvibecategory)
  - [*DeleteVibeCategory*](#deletevibecategory)
  - [*CreateTracker*](#createtracker)
  - [*UpdateTracker*](#updatetracker)
  - [*CreateEntry*](#createentry)
  - [*CreateAchievement*](#createachievement)
  - [*DeleteAchievement*](#deleteachievement)
  - [*UpsertThemeConfig*](#upsertthemeconfig)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `example`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## GetUser
You can execute the `GetUser` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getUser(options?: ExecuteQueryOptions): QueryPromise<GetUserData, undefined>;

interface GetUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetUserData, undefined>;
}
export const getUserRef: GetUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getUser(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetUserData, undefined>;

interface GetUserRef {
  ...
  (dc: DataConnect): QueryRef<GetUserData, undefined>;
}
export const getUserRef: GetUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getUserRef:
```typescript
const name = getUserRef.operationName;
console.log(name);
```

### Variables
The `GetUser` query has no variables.
### Return Type
Recall that executing the `GetUser` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetUserData {
  user?: {
    displayName: string;
    email: string;
  };
}
```
### Using `GetUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getUser } from '@dataconnect/generated';


// Call the `getUser()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getUser();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getUser(dataConnect);

console.log(data.user);

// Or, you can use the `Promise` API.
getUser().then((response) => {
  const data = response.data;
  console.log(data.user);
});
```

### Using `GetUser`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getUserRef } from '@dataconnect/generated';


// Call the `getUserRef()` function to get a reference to the query.
const ref = getUserRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getUserRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.user);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.user);
});
```

## ListThemeConfigs
You can execute the `ListThemeConfigs` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listThemeConfigs(options?: ExecuteQueryOptions): QueryPromise<ListThemeConfigsData, undefined>;

interface ListThemeConfigsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListThemeConfigsData, undefined>;
}
export const listThemeConfigsRef: ListThemeConfigsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listThemeConfigs(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListThemeConfigsData, undefined>;

interface ListThemeConfigsRef {
  ...
  (dc: DataConnect): QueryRef<ListThemeConfigsData, undefined>;
}
export const listThemeConfigsRef: ListThemeConfigsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listThemeConfigsRef:
```typescript
const name = listThemeConfigsRef.operationName;
console.log(name);
```

### Variables
The `ListThemeConfigs` query has no variables.
### Return Type
Recall that executing the `ListThemeConfigs` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListThemeConfigsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListThemeConfigsData {
  themeConfigs: ({
    primaryColor: string;
    accentColor: string;
  })[];
}
```
### Using `ListThemeConfigs`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listThemeConfigs } from '@dataconnect/generated';


// Call the `listThemeConfigs()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listThemeConfigs();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listThemeConfigs(dataConnect);

console.log(data.themeConfigs);

// Or, you can use the `Promise` API.
listThemeConfigs().then((response) => {
  const data = response.data;
  console.log(data.themeConfigs);
});
```

### Using `ListThemeConfigs`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listThemeConfigsRef } from '@dataconnect/generated';


// Call the `listThemeConfigsRef()` function to get a reference to the query.
const ref = listThemeConfigsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listThemeConfigsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.themeConfigs);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.themeConfigs);
});
```

## ListVibeCategories
You can execute the `ListVibeCategories` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listVibeCategories(options?: ExecuteQueryOptions): QueryPromise<ListVibeCategoriesData, undefined>;

interface ListVibeCategoriesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListVibeCategoriesData, undefined>;
}
export const listVibeCategoriesRef: ListVibeCategoriesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listVibeCategories(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListVibeCategoriesData, undefined>;

interface ListVibeCategoriesRef {
  ...
  (dc: DataConnect): QueryRef<ListVibeCategoriesData, undefined>;
}
export const listVibeCategoriesRef: ListVibeCategoriesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listVibeCategoriesRef:
```typescript
const name = listVibeCategoriesRef.operationName;
console.log(name);
```

### Variables
The `ListVibeCategories` query has no variables.
### Return Type
Recall that executing the `ListVibeCategories` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListVibeCategoriesData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListVibeCategoriesData {
  vibeCategories: ({
    name: string;
    iconKey: string;
  })[];
}
```
### Using `ListVibeCategories`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listVibeCategories } from '@dataconnect/generated';


// Call the `listVibeCategories()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listVibeCategories();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listVibeCategories(dataConnect);

console.log(data.vibeCategories);

// Or, you can use the `Promise` API.
listVibeCategories().then((response) => {
  const data = response.data;
  console.log(data.vibeCategories);
});
```

### Using `ListVibeCategories`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listVibeCategoriesRef } from '@dataconnect/generated';


// Call the `listVibeCategoriesRef()` function to get a reference to the query.
const ref = listVibeCategoriesRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listVibeCategoriesRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.vibeCategories);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.vibeCategories);
});
```

## ListTrackers
You can execute the `ListTrackers` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listTrackers(options?: ExecuteQueryOptions): QueryPromise<ListTrackersData, undefined>;

interface ListTrackersRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListTrackersData, undefined>;
}
export const listTrackersRef: ListTrackersRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listTrackers(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListTrackersData, undefined>;

interface ListTrackersRef {
  ...
  (dc: DataConnect): QueryRef<ListTrackersData, undefined>;
}
export const listTrackersRef: ListTrackersRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listTrackersRef:
```typescript
const name = listTrackersRef.operationName;
console.log(name);
```

### Variables
The `ListTrackers` query has no variables.
### Return Type
Recall that executing the `ListTrackers` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListTrackersData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListTrackersData {
  trackers: ({
    title: string;
    currentValue: number;
  })[];
}
```
### Using `ListTrackers`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listTrackers } from '@dataconnect/generated';


// Call the `listTrackers()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listTrackers();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listTrackers(dataConnect);

console.log(data.trackers);

// Or, you can use the `Promise` API.
listTrackers().then((response) => {
  const data = response.data;
  console.log(data.trackers);
});
```

### Using `ListTrackers`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listTrackersRef } from '@dataconnect/generated';


// Call the `listTrackersRef()` function to get a reference to the query.
const ref = listTrackersRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listTrackersRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.trackers);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.trackers);
});
```

## ListEntries
You can execute the `ListEntries` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listEntries(vars: ListEntriesVariables, options?: ExecuteQueryOptions): QueryPromise<ListEntriesData, ListEntriesVariables>;

interface ListEntriesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListEntriesVariables): QueryRef<ListEntriesData, ListEntriesVariables>;
}
export const listEntriesRef: ListEntriesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listEntries(dc: DataConnect, vars: ListEntriesVariables, options?: ExecuteQueryOptions): QueryPromise<ListEntriesData, ListEntriesVariables>;

interface ListEntriesRef {
  ...
  (dc: DataConnect, vars: ListEntriesVariables): QueryRef<ListEntriesData, ListEntriesVariables>;
}
export const listEntriesRef: ListEntriesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listEntriesRef:
```typescript
const name = listEntriesRef.operationName;
console.log(name);
```

### Variables
The `ListEntries` query requires an argument of type `ListEntriesVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListEntriesVariables {
  trackerId: UUIDString;
}
```
### Return Type
Recall that executing the `ListEntries` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListEntriesData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListEntriesData {
  entries: ({
    value: number;
    createdAt: TimestampString;
  })[];
}
```
### Using `ListEntries`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listEntries, ListEntriesVariables } from '@dataconnect/generated';

// The `ListEntries` query requires an argument of type `ListEntriesVariables`:
const listEntriesVars: ListEntriesVariables = {
  trackerId: ..., 
};

// Call the `listEntries()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listEntries(listEntriesVars);
// Variables can be defined inline as well.
const { data } = await listEntries({ trackerId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listEntries(dataConnect, listEntriesVars);

console.log(data.entries);

// Or, you can use the `Promise` API.
listEntries(listEntriesVars).then((response) => {
  const data = response.data;
  console.log(data.entries);
});
```

### Using `ListEntries`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listEntriesRef, ListEntriesVariables } from '@dataconnect/generated';

// The `ListEntries` query requires an argument of type `ListEntriesVariables`:
const listEntriesVars: ListEntriesVariables = {
  trackerId: ..., 
};

// Call the `listEntriesRef()` function to get a reference to the query.
const ref = listEntriesRef(listEntriesVars);
// Variables can be defined inline as well.
const ref = listEntriesRef({ trackerId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listEntriesRef(dataConnect, listEntriesVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.entries);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.entries);
});
```

## ListAchievements
You can execute the `ListAchievements` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listAchievements(options?: ExecuteQueryOptions): QueryPromise<ListAchievementsData, undefined>;

interface ListAchievementsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAchievementsData, undefined>;
}
export const listAchievementsRef: ListAchievementsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listAchievements(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListAchievementsData, undefined>;

interface ListAchievementsRef {
  ...
  (dc: DataConnect): QueryRef<ListAchievementsData, undefined>;
}
export const listAchievementsRef: ListAchievementsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listAchievementsRef:
```typescript
const name = listAchievementsRef.operationName;
console.log(name);
```

### Variables
The `ListAchievements` query has no variables.
### Return Type
Recall that executing the `ListAchievements` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListAchievementsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListAchievementsData {
  achievements: ({
    title: string;
    earnedAt?: TimestampString | null;
  })[];
}
```
### Using `ListAchievements`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listAchievements } from '@dataconnect/generated';


// Call the `listAchievements()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listAchievements();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listAchievements(dataConnect);

console.log(data.achievements);

// Or, you can use the `Promise` API.
listAchievements().then((response) => {
  const data = response.data;
  console.log(data.achievements);
});
```

### Using `ListAchievements`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listAchievementsRef } from '@dataconnect/generated';


// Call the `listAchievementsRef()` function to get a reference to the query.
const ref = listAchievementsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listAchievementsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.achievements);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.achievements);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreateUser
You can execute the `CreateUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createUser(): MutationPromise<CreateUserData, undefined>;

interface CreateUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateUserData, undefined>;
}
export const createUserRef: CreateUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createUser(dc: DataConnect): MutationPromise<CreateUserData, undefined>;

interface CreateUserRef {
  ...
  (dc: DataConnect): MutationRef<CreateUserData, undefined>;
}
export const createUserRef: CreateUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createUserRef:
```typescript
const name = createUserRef.operationName;
console.log(name);
```

### Variables
The `CreateUser` mutation has no variables.
### Return Type
Recall that executing the `CreateUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateUserData {
  user_insert: User_Key;
}
```
### Using `CreateUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createUser } from '@dataconnect/generated';


// Call the `createUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createUser();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createUser(dataConnect);

console.log(data.user_insert);

// Or, you can use the `Promise` API.
createUser().then((response) => {
  const data = response.data;
  console.log(data.user_insert);
});
```

### Using `CreateUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createUserRef } from '@dataconnect/generated';


// Call the `createUserRef()` function to get a reference to the mutation.
const ref = createUserRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createUserRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_insert);
});
```

## UpdateUser
You can execute the `UpdateUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateUser(vars: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;

interface UpdateUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
}
export const updateUserRef: UpdateUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateUser(dc: DataConnect, vars: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;

interface UpdateUserRef {
  ...
  (dc: DataConnect, vars: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
}
export const updateUserRef: UpdateUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateUserRef:
```typescript
const name = updateUserRef.operationName;
console.log(name);
```

### Variables
The `UpdateUser` mutation requires an argument of type `UpdateUserVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateUserVariables {
  displayName: string;
}
```
### Return Type
Recall that executing the `UpdateUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateUserData {
  user_update?: User_Key | null;
}
```
### Using `UpdateUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateUser, UpdateUserVariables } from '@dataconnect/generated';

// The `UpdateUser` mutation requires an argument of type `UpdateUserVariables`:
const updateUserVars: UpdateUserVariables = {
  displayName: ..., 
};

// Call the `updateUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateUser(updateUserVars);
// Variables can be defined inline as well.
const { data } = await updateUser({ displayName: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateUser(dataConnect, updateUserVars);

console.log(data.user_update);

// Or, you can use the `Promise` API.
updateUser(updateUserVars).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

### Using `UpdateUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateUserRef, UpdateUserVariables } from '@dataconnect/generated';

// The `UpdateUser` mutation requires an argument of type `UpdateUserVariables`:
const updateUserVars: UpdateUserVariables = {
  displayName: ..., 
};

// Call the `updateUserRef()` function to get a reference to the mutation.
const ref = updateUserRef(updateUserVars);
// Variables can be defined inline as well.
const ref = updateUserRef({ displayName: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateUserRef(dataConnect, updateUserVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

## CreateThemeConfig
You can execute the `CreateThemeConfig` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createThemeConfig(vars: CreateThemeConfigVariables): MutationPromise<CreateThemeConfigData, CreateThemeConfigVariables>;

interface CreateThemeConfigRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateThemeConfigVariables): MutationRef<CreateThemeConfigData, CreateThemeConfigVariables>;
}
export const createThemeConfigRef: CreateThemeConfigRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createThemeConfig(dc: DataConnect, vars: CreateThemeConfigVariables): MutationPromise<CreateThemeConfigData, CreateThemeConfigVariables>;

interface CreateThemeConfigRef {
  ...
  (dc: DataConnect, vars: CreateThemeConfigVariables): MutationRef<CreateThemeConfigData, CreateThemeConfigVariables>;
}
export const createThemeConfigRef: CreateThemeConfigRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createThemeConfigRef:
```typescript
const name = createThemeConfigRef.operationName;
console.log(name);
```

### Variables
The `CreateThemeConfig` mutation requires an argument of type `CreateThemeConfigVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateThemeConfigVariables {
  primary: string;
  accent: string;
}
```
### Return Type
Recall that executing the `CreateThemeConfig` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateThemeConfigData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateThemeConfigData {
  themeConfig_insert: ThemeConfig_Key;
}
```
### Using `CreateThemeConfig`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createThemeConfig, CreateThemeConfigVariables } from '@dataconnect/generated';

// The `CreateThemeConfig` mutation requires an argument of type `CreateThemeConfigVariables`:
const createThemeConfigVars: CreateThemeConfigVariables = {
  primary: ..., 
  accent: ..., 
};

// Call the `createThemeConfig()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createThemeConfig(createThemeConfigVars);
// Variables can be defined inline as well.
const { data } = await createThemeConfig({ primary: ..., accent: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createThemeConfig(dataConnect, createThemeConfigVars);

console.log(data.themeConfig_insert);

// Or, you can use the `Promise` API.
createThemeConfig(createThemeConfigVars).then((response) => {
  const data = response.data;
  console.log(data.themeConfig_insert);
});
```

### Using `CreateThemeConfig`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createThemeConfigRef, CreateThemeConfigVariables } from '@dataconnect/generated';

// The `CreateThemeConfig` mutation requires an argument of type `CreateThemeConfigVariables`:
const createThemeConfigVars: CreateThemeConfigVariables = {
  primary: ..., 
  accent: ..., 
};

// Call the `createThemeConfigRef()` function to get a reference to the mutation.
const ref = createThemeConfigRef(createThemeConfigVars);
// Variables can be defined inline as well.
const ref = createThemeConfigRef({ primary: ..., accent: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createThemeConfigRef(dataConnect, createThemeConfigVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.themeConfig_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.themeConfig_insert);
});
```

## DeleteThemeConfig
You can execute the `DeleteThemeConfig` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteThemeConfig(vars: DeleteThemeConfigVariables): MutationPromise<DeleteThemeConfigData, DeleteThemeConfigVariables>;

interface DeleteThemeConfigRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteThemeConfigVariables): MutationRef<DeleteThemeConfigData, DeleteThemeConfigVariables>;
}
export const deleteThemeConfigRef: DeleteThemeConfigRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteThemeConfig(dc: DataConnect, vars: DeleteThemeConfigVariables): MutationPromise<DeleteThemeConfigData, DeleteThemeConfigVariables>;

interface DeleteThemeConfigRef {
  ...
  (dc: DataConnect, vars: DeleteThemeConfigVariables): MutationRef<DeleteThemeConfigData, DeleteThemeConfigVariables>;
}
export const deleteThemeConfigRef: DeleteThemeConfigRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteThemeConfigRef:
```typescript
const name = deleteThemeConfigRef.operationName;
console.log(name);
```

### Variables
The `DeleteThemeConfig` mutation requires an argument of type `DeleteThemeConfigVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteThemeConfigVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteThemeConfig` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteThemeConfigData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteThemeConfigData {
  themeConfig_delete?: ThemeConfig_Key | null;
}
```
### Using `DeleteThemeConfig`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteThemeConfig, DeleteThemeConfigVariables } from '@dataconnect/generated';

// The `DeleteThemeConfig` mutation requires an argument of type `DeleteThemeConfigVariables`:
const deleteThemeConfigVars: DeleteThemeConfigVariables = {
  id: ..., 
};

// Call the `deleteThemeConfig()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteThemeConfig(deleteThemeConfigVars);
// Variables can be defined inline as well.
const { data } = await deleteThemeConfig({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteThemeConfig(dataConnect, deleteThemeConfigVars);

console.log(data.themeConfig_delete);

// Or, you can use the `Promise` API.
deleteThemeConfig(deleteThemeConfigVars).then((response) => {
  const data = response.data;
  console.log(data.themeConfig_delete);
});
```

### Using `DeleteThemeConfig`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteThemeConfigRef, DeleteThemeConfigVariables } from '@dataconnect/generated';

// The `DeleteThemeConfig` mutation requires an argument of type `DeleteThemeConfigVariables`:
const deleteThemeConfigVars: DeleteThemeConfigVariables = {
  id: ..., 
};

// Call the `deleteThemeConfigRef()` function to get a reference to the mutation.
const ref = deleteThemeConfigRef(deleteThemeConfigVars);
// Variables can be defined inline as well.
const ref = deleteThemeConfigRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteThemeConfigRef(dataConnect, deleteThemeConfigVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.themeConfig_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.themeConfig_delete);
});
```

## CreateVibeCategory
You can execute the `CreateVibeCategory` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createVibeCategory(vars: CreateVibeCategoryVariables): MutationPromise<CreateVibeCategoryData, CreateVibeCategoryVariables>;

interface CreateVibeCategoryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateVibeCategoryVariables): MutationRef<CreateVibeCategoryData, CreateVibeCategoryVariables>;
}
export const createVibeCategoryRef: CreateVibeCategoryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createVibeCategory(dc: DataConnect, vars: CreateVibeCategoryVariables): MutationPromise<CreateVibeCategoryData, CreateVibeCategoryVariables>;

interface CreateVibeCategoryRef {
  ...
  (dc: DataConnect, vars: CreateVibeCategoryVariables): MutationRef<CreateVibeCategoryData, CreateVibeCategoryVariables>;
}
export const createVibeCategoryRef: CreateVibeCategoryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createVibeCategoryRef:
```typescript
const name = createVibeCategoryRef.operationName;
console.log(name);
```

### Variables
The `CreateVibeCategory` mutation requires an argument of type `CreateVibeCategoryVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateVibeCategoryVariables {
  name: string;
  icon: string;
}
```
### Return Type
Recall that executing the `CreateVibeCategory` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateVibeCategoryData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateVibeCategoryData {
  vibeCategory_insert: VibeCategory_Key;
}
```
### Using `CreateVibeCategory`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createVibeCategory, CreateVibeCategoryVariables } from '@dataconnect/generated';

// The `CreateVibeCategory` mutation requires an argument of type `CreateVibeCategoryVariables`:
const createVibeCategoryVars: CreateVibeCategoryVariables = {
  name: ..., 
  icon: ..., 
};

// Call the `createVibeCategory()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createVibeCategory(createVibeCategoryVars);
// Variables can be defined inline as well.
const { data } = await createVibeCategory({ name: ..., icon: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createVibeCategory(dataConnect, createVibeCategoryVars);

console.log(data.vibeCategory_insert);

// Or, you can use the `Promise` API.
createVibeCategory(createVibeCategoryVars).then((response) => {
  const data = response.data;
  console.log(data.vibeCategory_insert);
});
```

### Using `CreateVibeCategory`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createVibeCategoryRef, CreateVibeCategoryVariables } from '@dataconnect/generated';

// The `CreateVibeCategory` mutation requires an argument of type `CreateVibeCategoryVariables`:
const createVibeCategoryVars: CreateVibeCategoryVariables = {
  name: ..., 
  icon: ..., 
};

// Call the `createVibeCategoryRef()` function to get a reference to the mutation.
const ref = createVibeCategoryRef(createVibeCategoryVars);
// Variables can be defined inline as well.
const ref = createVibeCategoryRef({ name: ..., icon: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createVibeCategoryRef(dataConnect, createVibeCategoryVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.vibeCategory_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.vibeCategory_insert);
});
```

## DeleteVibeCategory
You can execute the `DeleteVibeCategory` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteVibeCategory(vars: DeleteVibeCategoryVariables): MutationPromise<DeleteVibeCategoryData, DeleteVibeCategoryVariables>;

interface DeleteVibeCategoryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteVibeCategoryVariables): MutationRef<DeleteVibeCategoryData, DeleteVibeCategoryVariables>;
}
export const deleteVibeCategoryRef: DeleteVibeCategoryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteVibeCategory(dc: DataConnect, vars: DeleteVibeCategoryVariables): MutationPromise<DeleteVibeCategoryData, DeleteVibeCategoryVariables>;

interface DeleteVibeCategoryRef {
  ...
  (dc: DataConnect, vars: DeleteVibeCategoryVariables): MutationRef<DeleteVibeCategoryData, DeleteVibeCategoryVariables>;
}
export const deleteVibeCategoryRef: DeleteVibeCategoryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteVibeCategoryRef:
```typescript
const name = deleteVibeCategoryRef.operationName;
console.log(name);
```

### Variables
The `DeleteVibeCategory` mutation requires an argument of type `DeleteVibeCategoryVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteVibeCategoryVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteVibeCategory` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteVibeCategoryData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteVibeCategoryData {
  vibeCategory_delete?: VibeCategory_Key | null;
}
```
### Using `DeleteVibeCategory`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteVibeCategory, DeleteVibeCategoryVariables } from '@dataconnect/generated';

// The `DeleteVibeCategory` mutation requires an argument of type `DeleteVibeCategoryVariables`:
const deleteVibeCategoryVars: DeleteVibeCategoryVariables = {
  id: ..., 
};

// Call the `deleteVibeCategory()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteVibeCategory(deleteVibeCategoryVars);
// Variables can be defined inline as well.
const { data } = await deleteVibeCategory({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteVibeCategory(dataConnect, deleteVibeCategoryVars);

console.log(data.vibeCategory_delete);

// Or, you can use the `Promise` API.
deleteVibeCategory(deleteVibeCategoryVars).then((response) => {
  const data = response.data;
  console.log(data.vibeCategory_delete);
});
```

### Using `DeleteVibeCategory`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteVibeCategoryRef, DeleteVibeCategoryVariables } from '@dataconnect/generated';

// The `DeleteVibeCategory` mutation requires an argument of type `DeleteVibeCategoryVariables`:
const deleteVibeCategoryVars: DeleteVibeCategoryVariables = {
  id: ..., 
};

// Call the `deleteVibeCategoryRef()` function to get a reference to the mutation.
const ref = deleteVibeCategoryRef(deleteVibeCategoryVars);
// Variables can be defined inline as well.
const ref = deleteVibeCategoryRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteVibeCategoryRef(dataConnect, deleteVibeCategoryVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.vibeCategory_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.vibeCategory_delete);
});
```

## CreateTracker
You can execute the `CreateTracker` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createTracker(vars: CreateTrackerVariables): MutationPromise<CreateTrackerData, CreateTrackerVariables>;

interface CreateTrackerRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateTrackerVariables): MutationRef<CreateTrackerData, CreateTrackerVariables>;
}
export const createTrackerRef: CreateTrackerRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createTracker(dc: DataConnect, vars: CreateTrackerVariables): MutationPromise<CreateTrackerData, CreateTrackerVariables>;

interface CreateTrackerRef {
  ...
  (dc: DataConnect, vars: CreateTrackerVariables): MutationRef<CreateTrackerData, CreateTrackerVariables>;
}
export const createTrackerRef: CreateTrackerRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createTrackerRef:
```typescript
const name = createTrackerRef.operationName;
console.log(name);
```

### Variables
The `CreateTracker` mutation requires an argument of type `CreateTrackerVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateTrackerVariables {
  title: string;
  target: number;
  unit: string;
  vibeId: UUIDString;
}
```
### Return Type
Recall that executing the `CreateTracker` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateTrackerData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateTrackerData {
  tracker_insert: Tracker_Key;
}
```
### Using `CreateTracker`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createTracker, CreateTrackerVariables } from '@dataconnect/generated';

// The `CreateTracker` mutation requires an argument of type `CreateTrackerVariables`:
const createTrackerVars: CreateTrackerVariables = {
  title: ..., 
  target: ..., 
  unit: ..., 
  vibeId: ..., 
};

// Call the `createTracker()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createTracker(createTrackerVars);
// Variables can be defined inline as well.
const { data } = await createTracker({ title: ..., target: ..., unit: ..., vibeId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createTracker(dataConnect, createTrackerVars);

console.log(data.tracker_insert);

// Or, you can use the `Promise` API.
createTracker(createTrackerVars).then((response) => {
  const data = response.data;
  console.log(data.tracker_insert);
});
```

### Using `CreateTracker`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createTrackerRef, CreateTrackerVariables } from '@dataconnect/generated';

// The `CreateTracker` mutation requires an argument of type `CreateTrackerVariables`:
const createTrackerVars: CreateTrackerVariables = {
  title: ..., 
  target: ..., 
  unit: ..., 
  vibeId: ..., 
};

// Call the `createTrackerRef()` function to get a reference to the mutation.
const ref = createTrackerRef(createTrackerVars);
// Variables can be defined inline as well.
const ref = createTrackerRef({ title: ..., target: ..., unit: ..., vibeId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createTrackerRef(dataConnect, createTrackerVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.tracker_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.tracker_insert);
});
```

## UpdateTracker
You can execute the `UpdateTracker` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateTracker(vars: UpdateTrackerVariables): MutationPromise<UpdateTrackerData, UpdateTrackerVariables>;

interface UpdateTrackerRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateTrackerVariables): MutationRef<UpdateTrackerData, UpdateTrackerVariables>;
}
export const updateTrackerRef: UpdateTrackerRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateTracker(dc: DataConnect, vars: UpdateTrackerVariables): MutationPromise<UpdateTrackerData, UpdateTrackerVariables>;

interface UpdateTrackerRef {
  ...
  (dc: DataConnect, vars: UpdateTrackerVariables): MutationRef<UpdateTrackerData, UpdateTrackerVariables>;
}
export const updateTrackerRef: UpdateTrackerRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateTrackerRef:
```typescript
const name = updateTrackerRef.operationName;
console.log(name);
```

### Variables
The `UpdateTracker` mutation requires an argument of type `UpdateTrackerVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateTrackerVariables {
  id: UUIDString;
  currentValue: number;
}
```
### Return Type
Recall that executing the `UpdateTracker` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateTrackerData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateTrackerData {
  tracker_update?: Tracker_Key | null;
}
```
### Using `UpdateTracker`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateTracker, UpdateTrackerVariables } from '@dataconnect/generated';

// The `UpdateTracker` mutation requires an argument of type `UpdateTrackerVariables`:
const updateTrackerVars: UpdateTrackerVariables = {
  id: ..., 
  currentValue: ..., 
};

// Call the `updateTracker()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateTracker(updateTrackerVars);
// Variables can be defined inline as well.
const { data } = await updateTracker({ id: ..., currentValue: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateTracker(dataConnect, updateTrackerVars);

console.log(data.tracker_update);

// Or, you can use the `Promise` API.
updateTracker(updateTrackerVars).then((response) => {
  const data = response.data;
  console.log(data.tracker_update);
});
```

### Using `UpdateTracker`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateTrackerRef, UpdateTrackerVariables } from '@dataconnect/generated';

// The `UpdateTracker` mutation requires an argument of type `UpdateTrackerVariables`:
const updateTrackerVars: UpdateTrackerVariables = {
  id: ..., 
  currentValue: ..., 
};

// Call the `updateTrackerRef()` function to get a reference to the mutation.
const ref = updateTrackerRef(updateTrackerVars);
// Variables can be defined inline as well.
const ref = updateTrackerRef({ id: ..., currentValue: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateTrackerRef(dataConnect, updateTrackerVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.tracker_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.tracker_update);
});
```

## CreateEntry
You can execute the `CreateEntry` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createEntry(vars: CreateEntryVariables): MutationPromise<CreateEntryData, CreateEntryVariables>;

interface CreateEntryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateEntryVariables): MutationRef<CreateEntryData, CreateEntryVariables>;
}
export const createEntryRef: CreateEntryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createEntry(dc: DataConnect, vars: CreateEntryVariables): MutationPromise<CreateEntryData, CreateEntryVariables>;

interface CreateEntryRef {
  ...
  (dc: DataConnect, vars: CreateEntryVariables): MutationRef<CreateEntryData, CreateEntryVariables>;
}
export const createEntryRef: CreateEntryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createEntryRef:
```typescript
const name = createEntryRef.operationName;
console.log(name);
```

### Variables
The `CreateEntry` mutation requires an argument of type `CreateEntryVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateEntryVariables {
  trackerId: UUIDString;
  val: number;
}
```
### Return Type
Recall that executing the `CreateEntry` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateEntryData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateEntryData {
  entry_insert: Entry_Key;
}
```
### Using `CreateEntry`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createEntry, CreateEntryVariables } from '@dataconnect/generated';

// The `CreateEntry` mutation requires an argument of type `CreateEntryVariables`:
const createEntryVars: CreateEntryVariables = {
  trackerId: ..., 
  val: ..., 
};

// Call the `createEntry()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createEntry(createEntryVars);
// Variables can be defined inline as well.
const { data } = await createEntry({ trackerId: ..., val: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createEntry(dataConnect, createEntryVars);

console.log(data.entry_insert);

// Or, you can use the `Promise` API.
createEntry(createEntryVars).then((response) => {
  const data = response.data;
  console.log(data.entry_insert);
});
```

### Using `CreateEntry`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createEntryRef, CreateEntryVariables } from '@dataconnect/generated';

// The `CreateEntry` mutation requires an argument of type `CreateEntryVariables`:
const createEntryVars: CreateEntryVariables = {
  trackerId: ..., 
  val: ..., 
};

// Call the `createEntryRef()` function to get a reference to the mutation.
const ref = createEntryRef(createEntryVars);
// Variables can be defined inline as well.
const ref = createEntryRef({ trackerId: ..., val: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createEntryRef(dataConnect, createEntryVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.entry_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.entry_insert);
});
```

## CreateAchievement
You can execute the `CreateAchievement` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createAchievement(vars: CreateAchievementVariables): MutationPromise<CreateAchievementData, CreateAchievementVariables>;

interface CreateAchievementRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateAchievementVariables): MutationRef<CreateAchievementData, CreateAchievementVariables>;
}
export const createAchievementRef: CreateAchievementRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createAchievement(dc: DataConnect, vars: CreateAchievementVariables): MutationPromise<CreateAchievementData, CreateAchievementVariables>;

interface CreateAchievementRef {
  ...
  (dc: DataConnect, vars: CreateAchievementVariables): MutationRef<CreateAchievementData, CreateAchievementVariables>;
}
export const createAchievementRef: CreateAchievementRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createAchievementRef:
```typescript
const name = createAchievementRef.operationName;
console.log(name);
```

### Variables
The `CreateAchievement` mutation requires an argument of type `CreateAchievementVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateAchievementVariables {
  title: string;
  badge: string;
}
```
### Return Type
Recall that executing the `CreateAchievement` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateAchievementData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateAchievementData {
  achievement_insert: Achievement_Key;
}
```
### Using `CreateAchievement`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createAchievement, CreateAchievementVariables } from '@dataconnect/generated';

// The `CreateAchievement` mutation requires an argument of type `CreateAchievementVariables`:
const createAchievementVars: CreateAchievementVariables = {
  title: ..., 
  badge: ..., 
};

// Call the `createAchievement()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createAchievement(createAchievementVars);
// Variables can be defined inline as well.
const { data } = await createAchievement({ title: ..., badge: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createAchievement(dataConnect, createAchievementVars);

console.log(data.achievement_insert);

// Or, you can use the `Promise` API.
createAchievement(createAchievementVars).then((response) => {
  const data = response.data;
  console.log(data.achievement_insert);
});
```

### Using `CreateAchievement`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createAchievementRef, CreateAchievementVariables } from '@dataconnect/generated';

// The `CreateAchievement` mutation requires an argument of type `CreateAchievementVariables`:
const createAchievementVars: CreateAchievementVariables = {
  title: ..., 
  badge: ..., 
};

// Call the `createAchievementRef()` function to get a reference to the mutation.
const ref = createAchievementRef(createAchievementVars);
// Variables can be defined inline as well.
const ref = createAchievementRef({ title: ..., badge: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createAchievementRef(dataConnect, createAchievementVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.achievement_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.achievement_insert);
});
```

## DeleteAchievement
You can execute the `DeleteAchievement` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteAchievement(vars: DeleteAchievementVariables): MutationPromise<DeleteAchievementData, DeleteAchievementVariables>;

interface DeleteAchievementRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteAchievementVariables): MutationRef<DeleteAchievementData, DeleteAchievementVariables>;
}
export const deleteAchievementRef: DeleteAchievementRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteAchievement(dc: DataConnect, vars: DeleteAchievementVariables): MutationPromise<DeleteAchievementData, DeleteAchievementVariables>;

interface DeleteAchievementRef {
  ...
  (dc: DataConnect, vars: DeleteAchievementVariables): MutationRef<DeleteAchievementData, DeleteAchievementVariables>;
}
export const deleteAchievementRef: DeleteAchievementRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteAchievementRef:
```typescript
const name = deleteAchievementRef.operationName;
console.log(name);
```

### Variables
The `DeleteAchievement` mutation requires an argument of type `DeleteAchievementVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteAchievementVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteAchievement` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteAchievementData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteAchievementData {
  achievement_delete?: Achievement_Key | null;
}
```
### Using `DeleteAchievement`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteAchievement, DeleteAchievementVariables } from '@dataconnect/generated';

// The `DeleteAchievement` mutation requires an argument of type `DeleteAchievementVariables`:
const deleteAchievementVars: DeleteAchievementVariables = {
  id: ..., 
};

// Call the `deleteAchievement()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteAchievement(deleteAchievementVars);
// Variables can be defined inline as well.
const { data } = await deleteAchievement({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteAchievement(dataConnect, deleteAchievementVars);

console.log(data.achievement_delete);

// Or, you can use the `Promise` API.
deleteAchievement(deleteAchievementVars).then((response) => {
  const data = response.data;
  console.log(data.achievement_delete);
});
```

### Using `DeleteAchievement`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteAchievementRef, DeleteAchievementVariables } from '@dataconnect/generated';

// The `DeleteAchievement` mutation requires an argument of type `DeleteAchievementVariables`:
const deleteAchievementVars: DeleteAchievementVariables = {
  id: ..., 
};

// Call the `deleteAchievementRef()` function to get a reference to the mutation.
const ref = deleteAchievementRef(deleteAchievementVars);
// Variables can be defined inline as well.
const ref = deleteAchievementRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteAchievementRef(dataConnect, deleteAchievementVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.achievement_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.achievement_delete);
});
```

## UpsertThemeConfig
You can execute the `UpsertThemeConfig` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
upsertThemeConfig(vars: UpsertThemeConfigVariables): MutationPromise<UpsertThemeConfigData, UpsertThemeConfigVariables>;

interface UpsertThemeConfigRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpsertThemeConfigVariables): MutationRef<UpsertThemeConfigData, UpsertThemeConfigVariables>;
}
export const upsertThemeConfigRef: UpsertThemeConfigRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
upsertThemeConfig(dc: DataConnect, vars: UpsertThemeConfigVariables): MutationPromise<UpsertThemeConfigData, UpsertThemeConfigVariables>;

interface UpsertThemeConfigRef {
  ...
  (dc: DataConnect, vars: UpsertThemeConfigVariables): MutationRef<UpsertThemeConfigData, UpsertThemeConfigVariables>;
}
export const upsertThemeConfigRef: UpsertThemeConfigRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the upsertThemeConfigRef:
```typescript
const name = upsertThemeConfigRef.operationName;
console.log(name);
```

### Variables
The `UpsertThemeConfig` mutation requires an argument of type `UpsertThemeConfigVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpsertThemeConfigVariables {
  primary: string;
  accent: string;
}
```
### Return Type
Recall that executing the `UpsertThemeConfig` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpsertThemeConfigData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpsertThemeConfigData {
  themeConfig_upsert: ThemeConfig_Key;
}
```
### Using `UpsertThemeConfig`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, upsertThemeConfig, UpsertThemeConfigVariables } from '@dataconnect/generated';

// The `UpsertThemeConfig` mutation requires an argument of type `UpsertThemeConfigVariables`:
const upsertThemeConfigVars: UpsertThemeConfigVariables = {
  primary: ..., 
  accent: ..., 
};

// Call the `upsertThemeConfig()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await upsertThemeConfig(upsertThemeConfigVars);
// Variables can be defined inline as well.
const { data } = await upsertThemeConfig({ primary: ..., accent: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await upsertThemeConfig(dataConnect, upsertThemeConfigVars);

console.log(data.themeConfig_upsert);

// Or, you can use the `Promise` API.
upsertThemeConfig(upsertThemeConfigVars).then((response) => {
  const data = response.data;
  console.log(data.themeConfig_upsert);
});
```

### Using `UpsertThemeConfig`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, upsertThemeConfigRef, UpsertThemeConfigVariables } from '@dataconnect/generated';

// The `UpsertThemeConfig` mutation requires an argument of type `UpsertThemeConfigVariables`:
const upsertThemeConfigVars: UpsertThemeConfigVariables = {
  primary: ..., 
  accent: ..., 
};

// Call the `upsertThemeConfigRef()` function to get a reference to the mutation.
const ref = upsertThemeConfigRef(upsertThemeConfigVars);
// Variables can be defined inline as well.
const ref = upsertThemeConfigRef({ primary: ..., accent: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = upsertThemeConfigRef(dataConnect, upsertThemeConfigVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.themeConfig_upsert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.themeConfig_upsert);
});
```

