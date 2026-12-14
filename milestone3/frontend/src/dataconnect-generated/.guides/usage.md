# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.




### React
For each operation, there is a wrapper hook that can be used to call the operation.

Here are all of the hooks that get generated:
```ts
import { useCreateUser, useUpdateUser, useGetUser, useCreateThemeConfig, useDeleteThemeConfig, useListThemeConfigs, useCreateVibeCategory, useDeleteVibeCategory, useListVibeCategories, useCreateTracker } from '@dataconnect/generated/react';
// The types of these hooks are available in react/index.d.ts

const { data, isPending, isSuccess, isError, error } = useCreateUser();

const { data, isPending, isSuccess, isError, error } = useUpdateUser(updateUserVars);

const { data, isPending, isSuccess, isError, error } = useGetUser();

const { data, isPending, isSuccess, isError, error } = useCreateThemeConfig(createThemeConfigVars);

const { data, isPending, isSuccess, isError, error } = useDeleteThemeConfig(deleteThemeConfigVars);

const { data, isPending, isSuccess, isError, error } = useListThemeConfigs();

const { data, isPending, isSuccess, isError, error } = useCreateVibeCategory(createVibeCategoryVars);

const { data, isPending, isSuccess, isError, error } = useDeleteVibeCategory(deleteVibeCategoryVars);

const { data, isPending, isSuccess, isError, error } = useListVibeCategories();

const { data, isPending, isSuccess, isError, error } = useCreateTracker(createTrackerVars);

```

Here's an example from a different generated SDK:

```ts
import { useListAllMovies } from '@dataconnect/generated/react';

function MyComponent() {
  const { isLoading, data, error } = useListAllMovies();
  if(isLoading) {
    return <div>Loading...</div>
  }
  if(error) {
    return <div> An Error Occurred: {error} </div>
  }
}

// App.tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import MyComponent from './my-component';

function App() {
  const queryClient = new QueryClient();
  return <QueryClientProvider client={queryClient}>
    <MyComponent />
  </QueryClientProvider>
}
```



## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { createUser, updateUser, getUser, createThemeConfig, deleteThemeConfig, listThemeConfigs, createVibeCategory, deleteVibeCategory, listVibeCategories, createTracker } from '@dataconnect/generated';


// Operation CreateUser: 
const { data } = await CreateUser(dataConnect);

// Operation UpdateUser:  For variables, look at type UpdateUserVars in ../index.d.ts
const { data } = await UpdateUser(dataConnect, updateUserVars);

// Operation GetUser: 
const { data } = await GetUser(dataConnect);

// Operation CreateThemeConfig:  For variables, look at type CreateThemeConfigVars in ../index.d.ts
const { data } = await CreateThemeConfig(dataConnect, createThemeConfigVars);

// Operation DeleteThemeConfig:  For variables, look at type DeleteThemeConfigVars in ../index.d.ts
const { data } = await DeleteThemeConfig(dataConnect, deleteThemeConfigVars);

// Operation ListThemeConfigs: 
const { data } = await ListThemeConfigs(dataConnect);

// Operation CreateVibeCategory:  For variables, look at type CreateVibeCategoryVars in ../index.d.ts
const { data } = await CreateVibeCategory(dataConnect, createVibeCategoryVars);

// Operation DeleteVibeCategory:  For variables, look at type DeleteVibeCategoryVars in ../index.d.ts
const { data } = await DeleteVibeCategory(dataConnect, deleteVibeCategoryVars);

// Operation ListVibeCategories: 
const { data } = await ListVibeCategories(dataConnect);

// Operation CreateTracker:  For variables, look at type CreateTrackerVars in ../index.d.ts
const { data } = await CreateTracker(dataConnect, createTrackerVars);


```