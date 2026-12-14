import { ConnectorConfig, DataConnect, OperationOptions, ExecuteOperationResponse } from 'firebase-admin/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;


export interface Achievement_Key {
  id: UUIDString;
  __typename?: 'Achievement_Key';
}

export interface CreateAchievementData {
  achievement_insert: Achievement_Key;
}

export interface CreateAchievementVariables {
  title: string;
  badge: string;
}

export interface CreateEntryData {
  entry_insert: Entry_Key;
}

export interface CreateEntryVariables {
  trackerId: UUIDString;
  val: number;
}

export interface CreateThemeConfigData {
  themeConfig_insert: ThemeConfig_Key;
}

export interface CreateThemeConfigVariables {
  primary: string;
  accent: string;
}

export interface CreateTrackerData {
  tracker_insert: Tracker_Key;
}

export interface CreateTrackerVariables {
  title: string;
  target: number;
  unit: string;
  vibeId: UUIDString;
}

export interface CreateUserData {
  user_insert: User_Key;
}

export interface CreateVibeCategoryData {
  vibeCategory_insert: VibeCategory_Key;
}

export interface CreateVibeCategoryVariables {
  name: string;
  icon: string;
}

export interface DeleteAchievementData {
  achievement_delete?: Achievement_Key | null;
}

export interface DeleteAchievementVariables {
  id: UUIDString;
}

export interface DeleteThemeConfigData {
  themeConfig_delete?: ThemeConfig_Key | null;
}

export interface DeleteThemeConfigVariables {
  id: UUIDString;
}

export interface DeleteVibeCategoryData {
  vibeCategory_delete?: VibeCategory_Key | null;
}

export interface DeleteVibeCategoryVariables {
  id: UUIDString;
}

export interface Entry_Key {
  id: UUIDString;
  __typename?: 'Entry_Key';
}

export interface GetUserData {
  user?: {
    displayName: string;
    email: string;
  };
}

export interface ListAchievementsData {
  achievements: ({
    title: string;
    earnedAt?: TimestampString | null;
  })[];
}

export interface ListEntriesData {
  entries: ({
    value: number;
    createdAt: TimestampString;
  })[];
}

export interface ListEntriesVariables {
  trackerId: UUIDString;
}

export interface ListThemeConfigsData {
  themeConfigs: ({
    primaryColor: string;
    accentColor: string;
  })[];
}

export interface ListTrackersData {
  trackers: ({
    title: string;
    currentValue: number;
  })[];
}

export interface ListVibeCategoriesData {
  vibeCategories: ({
    name: string;
    iconKey: string;
  })[];
}

export interface ThemeConfig_Key {
  id: UUIDString;
  __typename?: 'ThemeConfig_Key';
}

export interface Tracker_Key {
  id: UUIDString;
  __typename?: 'Tracker_Key';
}

export interface UpdateTrackerData {
  tracker_update?: Tracker_Key | null;
}

export interface UpdateTrackerVariables {
  id: UUIDString;
  currentValue: number;
}

export interface UpdateUserData {
  user_update?: User_Key | null;
}

export interface UpdateUserVariables {
  displayName: string;
}

export interface UpsertThemeConfigData {
  themeConfig_upsert: ThemeConfig_Key;
}

export interface UpsertThemeConfigVariables {
  primary: string;
  accent: string;
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

export interface VibeCategory_Key {
  id: UUIDString;
  __typename?: 'VibeCategory_Key';
}

/** Generated Node Admin SDK operation action function for the 'CreateUser' Mutation. Allow users to execute without passing in DataConnect. */
export function createUser(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateUserData>>;
/** Generated Node Admin SDK operation action function for the 'CreateUser' Mutation. Allow users to pass in custom DataConnect instances. */
export function createUser(options?: OperationOptions): Promise<ExecuteOperationResponse<CreateUserData>>;

/** Generated Node Admin SDK operation action function for the 'UpdateUser' Mutation. Allow users to execute without passing in DataConnect. */
export function updateUser(dc: DataConnect, vars: UpdateUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateUserData>>;
/** Generated Node Admin SDK operation action function for the 'UpdateUser' Mutation. Allow users to pass in custom DataConnect instances. */
export function updateUser(vars: UpdateUserVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateUserData>>;

/** Generated Node Admin SDK operation action function for the 'GetUser' Query. Allow users to execute without passing in DataConnect. */
export function getUser(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<GetUserData>>;
/** Generated Node Admin SDK operation action function for the 'GetUser' Query. Allow users to pass in custom DataConnect instances. */
export function getUser(options?: OperationOptions): Promise<ExecuteOperationResponse<GetUserData>>;

/** Generated Node Admin SDK operation action function for the 'CreateThemeConfig' Mutation. Allow users to execute without passing in DataConnect. */
export function createThemeConfig(dc: DataConnect, vars: CreateThemeConfigVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateThemeConfigData>>;
/** Generated Node Admin SDK operation action function for the 'CreateThemeConfig' Mutation. Allow users to pass in custom DataConnect instances. */
export function createThemeConfig(vars: CreateThemeConfigVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateThemeConfigData>>;

/** Generated Node Admin SDK operation action function for the 'DeleteThemeConfig' Mutation. Allow users to execute without passing in DataConnect. */
export function deleteThemeConfig(dc: DataConnect, vars: DeleteThemeConfigVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteThemeConfigData>>;
/** Generated Node Admin SDK operation action function for the 'DeleteThemeConfig' Mutation. Allow users to pass in custom DataConnect instances. */
export function deleteThemeConfig(vars: DeleteThemeConfigVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteThemeConfigData>>;

/** Generated Node Admin SDK operation action function for the 'ListThemeConfigs' Query. Allow users to execute without passing in DataConnect. */
export function listThemeConfigs(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<ListThemeConfigsData>>;
/** Generated Node Admin SDK operation action function for the 'ListThemeConfigs' Query. Allow users to pass in custom DataConnect instances. */
export function listThemeConfigs(options?: OperationOptions): Promise<ExecuteOperationResponse<ListThemeConfigsData>>;

/** Generated Node Admin SDK operation action function for the 'CreateVibeCategory' Mutation. Allow users to execute without passing in DataConnect. */
export function createVibeCategory(dc: DataConnect, vars: CreateVibeCategoryVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateVibeCategoryData>>;
/** Generated Node Admin SDK operation action function for the 'CreateVibeCategory' Mutation. Allow users to pass in custom DataConnect instances. */
export function createVibeCategory(vars: CreateVibeCategoryVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateVibeCategoryData>>;

/** Generated Node Admin SDK operation action function for the 'DeleteVibeCategory' Mutation. Allow users to execute without passing in DataConnect. */
export function deleteVibeCategory(dc: DataConnect, vars: DeleteVibeCategoryVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteVibeCategoryData>>;
/** Generated Node Admin SDK operation action function for the 'DeleteVibeCategory' Mutation. Allow users to pass in custom DataConnect instances. */
export function deleteVibeCategory(vars: DeleteVibeCategoryVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteVibeCategoryData>>;

/** Generated Node Admin SDK operation action function for the 'ListVibeCategories' Query. Allow users to execute without passing in DataConnect. */
export function listVibeCategories(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<ListVibeCategoriesData>>;
/** Generated Node Admin SDK operation action function for the 'ListVibeCategories' Query. Allow users to pass in custom DataConnect instances. */
export function listVibeCategories(options?: OperationOptions): Promise<ExecuteOperationResponse<ListVibeCategoriesData>>;

/** Generated Node Admin SDK operation action function for the 'CreateTracker' Mutation. Allow users to execute without passing in DataConnect. */
export function createTracker(dc: DataConnect, vars: CreateTrackerVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateTrackerData>>;
/** Generated Node Admin SDK operation action function for the 'CreateTracker' Mutation. Allow users to pass in custom DataConnect instances. */
export function createTracker(vars: CreateTrackerVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateTrackerData>>;

/** Generated Node Admin SDK operation action function for the 'UpdateTracker' Mutation. Allow users to execute without passing in DataConnect. */
export function updateTracker(dc: DataConnect, vars: UpdateTrackerVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateTrackerData>>;
/** Generated Node Admin SDK operation action function for the 'UpdateTracker' Mutation. Allow users to pass in custom DataConnect instances. */
export function updateTracker(vars: UpdateTrackerVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpdateTrackerData>>;

/** Generated Node Admin SDK operation action function for the 'ListTrackers' Query. Allow users to execute without passing in DataConnect. */
export function listTrackers(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<ListTrackersData>>;
/** Generated Node Admin SDK operation action function for the 'ListTrackers' Query. Allow users to pass in custom DataConnect instances. */
export function listTrackers(options?: OperationOptions): Promise<ExecuteOperationResponse<ListTrackersData>>;

/** Generated Node Admin SDK operation action function for the 'CreateEntry' Mutation. Allow users to execute without passing in DataConnect. */
export function createEntry(dc: DataConnect, vars: CreateEntryVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateEntryData>>;
/** Generated Node Admin SDK operation action function for the 'CreateEntry' Mutation. Allow users to pass in custom DataConnect instances. */
export function createEntry(vars: CreateEntryVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateEntryData>>;

/** Generated Node Admin SDK operation action function for the 'ListEntries' Query. Allow users to execute without passing in DataConnect. */
export function listEntries(dc: DataConnect, vars: ListEntriesVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListEntriesData>>;
/** Generated Node Admin SDK operation action function for the 'ListEntries' Query. Allow users to pass in custom DataConnect instances. */
export function listEntries(vars: ListEntriesVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<ListEntriesData>>;

/** Generated Node Admin SDK operation action function for the 'CreateAchievement' Mutation. Allow users to execute without passing in DataConnect. */
export function createAchievement(dc: DataConnect, vars: CreateAchievementVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateAchievementData>>;
/** Generated Node Admin SDK operation action function for the 'CreateAchievement' Mutation. Allow users to pass in custom DataConnect instances. */
export function createAchievement(vars: CreateAchievementVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<CreateAchievementData>>;

/** Generated Node Admin SDK operation action function for the 'DeleteAchievement' Mutation. Allow users to execute without passing in DataConnect. */
export function deleteAchievement(dc: DataConnect, vars: DeleteAchievementVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteAchievementData>>;
/** Generated Node Admin SDK operation action function for the 'DeleteAchievement' Mutation. Allow users to pass in custom DataConnect instances. */
export function deleteAchievement(vars: DeleteAchievementVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<DeleteAchievementData>>;

/** Generated Node Admin SDK operation action function for the 'ListAchievements' Query. Allow users to execute without passing in DataConnect. */
export function listAchievements(dc: DataConnect, options?: OperationOptions): Promise<ExecuteOperationResponse<ListAchievementsData>>;
/** Generated Node Admin SDK operation action function for the 'ListAchievements' Query. Allow users to pass in custom DataConnect instances. */
export function listAchievements(options?: OperationOptions): Promise<ExecuteOperationResponse<ListAchievementsData>>;

/** Generated Node Admin SDK operation action function for the 'UpsertThemeConfig' Mutation. Allow users to execute without passing in DataConnect. */
export function upsertThemeConfig(dc: DataConnect, vars: UpsertThemeConfigVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpsertThemeConfigData>>;
/** Generated Node Admin SDK operation action function for the 'UpsertThemeConfig' Mutation. Allow users to pass in custom DataConnect instances. */
export function upsertThemeConfig(vars: UpsertThemeConfigVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<UpsertThemeConfigData>>;

