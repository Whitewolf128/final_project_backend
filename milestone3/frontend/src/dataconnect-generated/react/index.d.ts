import { CreateUserData, UpdateUserData, UpdateUserVariables, GetUserData, CreateThemeConfigData, CreateThemeConfigVariables, DeleteThemeConfigData, DeleteThemeConfigVariables, ListThemeConfigsData, CreateVibeCategoryData, CreateVibeCategoryVariables, DeleteVibeCategoryData, DeleteVibeCategoryVariables, ListVibeCategoriesData, CreateTrackerData, CreateTrackerVariables, UpdateTrackerData, UpdateTrackerVariables, ListTrackersData, CreateEntryData, CreateEntryVariables, ListEntriesData, ListEntriesVariables, CreateAchievementData, CreateAchievementVariables, DeleteAchievementData, DeleteAchievementVariables, ListAchievementsData, UpsertThemeConfigData, UpsertThemeConfigVariables } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useCreateUser(options?: useDataConnectMutationOptions<CreateUserData, FirebaseError, void>): UseDataConnectMutationResult<CreateUserData, undefined>;
export function useCreateUser(dc: DataConnect, options?: useDataConnectMutationOptions<CreateUserData, FirebaseError, void>): UseDataConnectMutationResult<CreateUserData, undefined>;

export function useUpdateUser(options?: useDataConnectMutationOptions<UpdateUserData, FirebaseError, UpdateUserVariables>): UseDataConnectMutationResult<UpdateUserData, UpdateUserVariables>;
export function useUpdateUser(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateUserData, FirebaseError, UpdateUserVariables>): UseDataConnectMutationResult<UpdateUserData, UpdateUserVariables>;

export function useGetUser(options?: useDataConnectQueryOptions<GetUserData>): UseDataConnectQueryResult<GetUserData, undefined>;
export function useGetUser(dc: DataConnect, options?: useDataConnectQueryOptions<GetUserData>): UseDataConnectQueryResult<GetUserData, undefined>;

export function useCreateThemeConfig(options?: useDataConnectMutationOptions<CreateThemeConfigData, FirebaseError, CreateThemeConfigVariables>): UseDataConnectMutationResult<CreateThemeConfigData, CreateThemeConfigVariables>;
export function useCreateThemeConfig(dc: DataConnect, options?: useDataConnectMutationOptions<CreateThemeConfigData, FirebaseError, CreateThemeConfigVariables>): UseDataConnectMutationResult<CreateThemeConfigData, CreateThemeConfigVariables>;

export function useDeleteThemeConfig(options?: useDataConnectMutationOptions<DeleteThemeConfigData, FirebaseError, DeleteThemeConfigVariables>): UseDataConnectMutationResult<DeleteThemeConfigData, DeleteThemeConfigVariables>;
export function useDeleteThemeConfig(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteThemeConfigData, FirebaseError, DeleteThemeConfigVariables>): UseDataConnectMutationResult<DeleteThemeConfigData, DeleteThemeConfigVariables>;

export function useListThemeConfigs(options?: useDataConnectQueryOptions<ListThemeConfigsData>): UseDataConnectQueryResult<ListThemeConfigsData, undefined>;
export function useListThemeConfigs(dc: DataConnect, options?: useDataConnectQueryOptions<ListThemeConfigsData>): UseDataConnectQueryResult<ListThemeConfigsData, undefined>;

export function useCreateVibeCategory(options?: useDataConnectMutationOptions<CreateVibeCategoryData, FirebaseError, CreateVibeCategoryVariables>): UseDataConnectMutationResult<CreateVibeCategoryData, CreateVibeCategoryVariables>;
export function useCreateVibeCategory(dc: DataConnect, options?: useDataConnectMutationOptions<CreateVibeCategoryData, FirebaseError, CreateVibeCategoryVariables>): UseDataConnectMutationResult<CreateVibeCategoryData, CreateVibeCategoryVariables>;

export function useDeleteVibeCategory(options?: useDataConnectMutationOptions<DeleteVibeCategoryData, FirebaseError, DeleteVibeCategoryVariables>): UseDataConnectMutationResult<DeleteVibeCategoryData, DeleteVibeCategoryVariables>;
export function useDeleteVibeCategory(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteVibeCategoryData, FirebaseError, DeleteVibeCategoryVariables>): UseDataConnectMutationResult<DeleteVibeCategoryData, DeleteVibeCategoryVariables>;

export function useListVibeCategories(options?: useDataConnectQueryOptions<ListVibeCategoriesData>): UseDataConnectQueryResult<ListVibeCategoriesData, undefined>;
export function useListVibeCategories(dc: DataConnect, options?: useDataConnectQueryOptions<ListVibeCategoriesData>): UseDataConnectQueryResult<ListVibeCategoriesData, undefined>;

export function useCreateTracker(options?: useDataConnectMutationOptions<CreateTrackerData, FirebaseError, CreateTrackerVariables>): UseDataConnectMutationResult<CreateTrackerData, CreateTrackerVariables>;
export function useCreateTracker(dc: DataConnect, options?: useDataConnectMutationOptions<CreateTrackerData, FirebaseError, CreateTrackerVariables>): UseDataConnectMutationResult<CreateTrackerData, CreateTrackerVariables>;

export function useUpdateTracker(options?: useDataConnectMutationOptions<UpdateTrackerData, FirebaseError, UpdateTrackerVariables>): UseDataConnectMutationResult<UpdateTrackerData, UpdateTrackerVariables>;
export function useUpdateTracker(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateTrackerData, FirebaseError, UpdateTrackerVariables>): UseDataConnectMutationResult<UpdateTrackerData, UpdateTrackerVariables>;

export function useListTrackers(options?: useDataConnectQueryOptions<ListTrackersData>): UseDataConnectQueryResult<ListTrackersData, undefined>;
export function useListTrackers(dc: DataConnect, options?: useDataConnectQueryOptions<ListTrackersData>): UseDataConnectQueryResult<ListTrackersData, undefined>;

export function useCreateEntry(options?: useDataConnectMutationOptions<CreateEntryData, FirebaseError, CreateEntryVariables>): UseDataConnectMutationResult<CreateEntryData, CreateEntryVariables>;
export function useCreateEntry(dc: DataConnect, options?: useDataConnectMutationOptions<CreateEntryData, FirebaseError, CreateEntryVariables>): UseDataConnectMutationResult<CreateEntryData, CreateEntryVariables>;

export function useListEntries(vars: ListEntriesVariables, options?: useDataConnectQueryOptions<ListEntriesData>): UseDataConnectQueryResult<ListEntriesData, ListEntriesVariables>;
export function useListEntries(dc: DataConnect, vars: ListEntriesVariables, options?: useDataConnectQueryOptions<ListEntriesData>): UseDataConnectQueryResult<ListEntriesData, ListEntriesVariables>;

export function useCreateAchievement(options?: useDataConnectMutationOptions<CreateAchievementData, FirebaseError, CreateAchievementVariables>): UseDataConnectMutationResult<CreateAchievementData, CreateAchievementVariables>;
export function useCreateAchievement(dc: DataConnect, options?: useDataConnectMutationOptions<CreateAchievementData, FirebaseError, CreateAchievementVariables>): UseDataConnectMutationResult<CreateAchievementData, CreateAchievementVariables>;

export function useDeleteAchievement(options?: useDataConnectMutationOptions<DeleteAchievementData, FirebaseError, DeleteAchievementVariables>): UseDataConnectMutationResult<DeleteAchievementData, DeleteAchievementVariables>;
export function useDeleteAchievement(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteAchievementData, FirebaseError, DeleteAchievementVariables>): UseDataConnectMutationResult<DeleteAchievementData, DeleteAchievementVariables>;

export function useListAchievements(options?: useDataConnectQueryOptions<ListAchievementsData>): UseDataConnectQueryResult<ListAchievementsData, undefined>;
export function useListAchievements(dc: DataConnect, options?: useDataConnectQueryOptions<ListAchievementsData>): UseDataConnectQueryResult<ListAchievementsData, undefined>;

export function useUpsertThemeConfig(options?: useDataConnectMutationOptions<UpsertThemeConfigData, FirebaseError, UpsertThemeConfigVariables>): UseDataConnectMutationResult<UpsertThemeConfigData, UpsertThemeConfigVariables>;
export function useUpsertThemeConfig(dc: DataConnect, options?: useDataConnectMutationOptions<UpsertThemeConfigData, FirebaseError, UpsertThemeConfigVariables>): UseDataConnectMutationResult<UpsertThemeConfigData, UpsertThemeConfigVariables>;
