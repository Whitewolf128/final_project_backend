import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise, DataConnectSettings } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;
export const dataConnectSettings: DataConnectSettings;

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

interface CreateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateUserData, undefined>;
  operationName: string;
}
export const createUserRef: CreateUserRef;

export function createUser(): MutationPromise<CreateUserData, undefined>;
export function createUser(dc: DataConnect): MutationPromise<CreateUserData, undefined>;

interface UpdateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
  operationName: string;
}
export const updateUserRef: UpdateUserRef;

export function updateUser(vars: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;
export function updateUser(dc: DataConnect, vars: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;

interface GetUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetUserData, undefined>;
  operationName: string;
}
export const getUserRef: GetUserRef;

export function getUser(options?: ExecuteQueryOptions): QueryPromise<GetUserData, undefined>;
export function getUser(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetUserData, undefined>;

interface CreateThemeConfigRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateThemeConfigVariables): MutationRef<CreateThemeConfigData, CreateThemeConfigVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateThemeConfigVariables): MutationRef<CreateThemeConfigData, CreateThemeConfigVariables>;
  operationName: string;
}
export const createThemeConfigRef: CreateThemeConfigRef;

export function createThemeConfig(vars: CreateThemeConfigVariables): MutationPromise<CreateThemeConfigData, CreateThemeConfigVariables>;
export function createThemeConfig(dc: DataConnect, vars: CreateThemeConfigVariables): MutationPromise<CreateThemeConfigData, CreateThemeConfigVariables>;

interface DeleteThemeConfigRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteThemeConfigVariables): MutationRef<DeleteThemeConfigData, DeleteThemeConfigVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteThemeConfigVariables): MutationRef<DeleteThemeConfigData, DeleteThemeConfigVariables>;
  operationName: string;
}
export const deleteThemeConfigRef: DeleteThemeConfigRef;

export function deleteThemeConfig(vars: DeleteThemeConfigVariables): MutationPromise<DeleteThemeConfigData, DeleteThemeConfigVariables>;
export function deleteThemeConfig(dc: DataConnect, vars: DeleteThemeConfigVariables): MutationPromise<DeleteThemeConfigData, DeleteThemeConfigVariables>;

interface ListThemeConfigsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListThemeConfigsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListThemeConfigsData, undefined>;
  operationName: string;
}
export const listThemeConfigsRef: ListThemeConfigsRef;

export function listThemeConfigs(options?: ExecuteQueryOptions): QueryPromise<ListThemeConfigsData, undefined>;
export function listThemeConfigs(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListThemeConfigsData, undefined>;

interface CreateVibeCategoryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateVibeCategoryVariables): MutationRef<CreateVibeCategoryData, CreateVibeCategoryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateVibeCategoryVariables): MutationRef<CreateVibeCategoryData, CreateVibeCategoryVariables>;
  operationName: string;
}
export const createVibeCategoryRef: CreateVibeCategoryRef;

export function createVibeCategory(vars: CreateVibeCategoryVariables): MutationPromise<CreateVibeCategoryData, CreateVibeCategoryVariables>;
export function createVibeCategory(dc: DataConnect, vars: CreateVibeCategoryVariables): MutationPromise<CreateVibeCategoryData, CreateVibeCategoryVariables>;

interface DeleteVibeCategoryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteVibeCategoryVariables): MutationRef<DeleteVibeCategoryData, DeleteVibeCategoryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteVibeCategoryVariables): MutationRef<DeleteVibeCategoryData, DeleteVibeCategoryVariables>;
  operationName: string;
}
export const deleteVibeCategoryRef: DeleteVibeCategoryRef;

export function deleteVibeCategory(vars: DeleteVibeCategoryVariables): MutationPromise<DeleteVibeCategoryData, DeleteVibeCategoryVariables>;
export function deleteVibeCategory(dc: DataConnect, vars: DeleteVibeCategoryVariables): MutationPromise<DeleteVibeCategoryData, DeleteVibeCategoryVariables>;

interface ListVibeCategoriesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListVibeCategoriesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListVibeCategoriesData, undefined>;
  operationName: string;
}
export const listVibeCategoriesRef: ListVibeCategoriesRef;

export function listVibeCategories(options?: ExecuteQueryOptions): QueryPromise<ListVibeCategoriesData, undefined>;
export function listVibeCategories(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListVibeCategoriesData, undefined>;

interface CreateTrackerRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateTrackerVariables): MutationRef<CreateTrackerData, CreateTrackerVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateTrackerVariables): MutationRef<CreateTrackerData, CreateTrackerVariables>;
  operationName: string;
}
export const createTrackerRef: CreateTrackerRef;

export function createTracker(vars: CreateTrackerVariables): MutationPromise<CreateTrackerData, CreateTrackerVariables>;
export function createTracker(dc: DataConnect, vars: CreateTrackerVariables): MutationPromise<CreateTrackerData, CreateTrackerVariables>;

interface UpdateTrackerRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateTrackerVariables): MutationRef<UpdateTrackerData, UpdateTrackerVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateTrackerVariables): MutationRef<UpdateTrackerData, UpdateTrackerVariables>;
  operationName: string;
}
export const updateTrackerRef: UpdateTrackerRef;

export function updateTracker(vars: UpdateTrackerVariables): MutationPromise<UpdateTrackerData, UpdateTrackerVariables>;
export function updateTracker(dc: DataConnect, vars: UpdateTrackerVariables): MutationPromise<UpdateTrackerData, UpdateTrackerVariables>;

interface ListTrackersRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListTrackersData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListTrackersData, undefined>;
  operationName: string;
}
export const listTrackersRef: ListTrackersRef;

export function listTrackers(options?: ExecuteQueryOptions): QueryPromise<ListTrackersData, undefined>;
export function listTrackers(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListTrackersData, undefined>;

interface CreateEntryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateEntryVariables): MutationRef<CreateEntryData, CreateEntryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateEntryVariables): MutationRef<CreateEntryData, CreateEntryVariables>;
  operationName: string;
}
export const createEntryRef: CreateEntryRef;

export function createEntry(vars: CreateEntryVariables): MutationPromise<CreateEntryData, CreateEntryVariables>;
export function createEntry(dc: DataConnect, vars: CreateEntryVariables): MutationPromise<CreateEntryData, CreateEntryVariables>;

interface ListEntriesRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListEntriesVariables): QueryRef<ListEntriesData, ListEntriesVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListEntriesVariables): QueryRef<ListEntriesData, ListEntriesVariables>;
  operationName: string;
}
export const listEntriesRef: ListEntriesRef;

export function listEntries(vars: ListEntriesVariables, options?: ExecuteQueryOptions): QueryPromise<ListEntriesData, ListEntriesVariables>;
export function listEntries(dc: DataConnect, vars: ListEntriesVariables, options?: ExecuteQueryOptions): QueryPromise<ListEntriesData, ListEntriesVariables>;

interface CreateAchievementRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateAchievementVariables): MutationRef<CreateAchievementData, CreateAchievementVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateAchievementVariables): MutationRef<CreateAchievementData, CreateAchievementVariables>;
  operationName: string;
}
export const createAchievementRef: CreateAchievementRef;

export function createAchievement(vars: CreateAchievementVariables): MutationPromise<CreateAchievementData, CreateAchievementVariables>;
export function createAchievement(dc: DataConnect, vars: CreateAchievementVariables): MutationPromise<CreateAchievementData, CreateAchievementVariables>;

interface DeleteAchievementRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteAchievementVariables): MutationRef<DeleteAchievementData, DeleteAchievementVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteAchievementVariables): MutationRef<DeleteAchievementData, DeleteAchievementVariables>;
  operationName: string;
}
export const deleteAchievementRef: DeleteAchievementRef;

export function deleteAchievement(vars: DeleteAchievementVariables): MutationPromise<DeleteAchievementData, DeleteAchievementVariables>;
export function deleteAchievement(dc: DataConnect, vars: DeleteAchievementVariables): MutationPromise<DeleteAchievementData, DeleteAchievementVariables>;

interface ListAchievementsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAchievementsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListAchievementsData, undefined>;
  operationName: string;
}
export const listAchievementsRef: ListAchievementsRef;

export function listAchievements(options?: ExecuteQueryOptions): QueryPromise<ListAchievementsData, undefined>;
export function listAchievements(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListAchievementsData, undefined>;

interface UpsertThemeConfigRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpsertThemeConfigVariables): MutationRef<UpsertThemeConfigData, UpsertThemeConfigVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpsertThemeConfigVariables): MutationRef<UpsertThemeConfigData, UpsertThemeConfigVariables>;
  operationName: string;
}
export const upsertThemeConfigRef: UpsertThemeConfigRef;

export function upsertThemeConfig(vars: UpsertThemeConfigVariables): MutationPromise<UpsertThemeConfigData, UpsertThemeConfigVariables>;
export function upsertThemeConfig(dc: DataConnect, vars: UpsertThemeConfigVariables): MutationPromise<UpsertThemeConfigData, UpsertThemeConfigVariables>;

