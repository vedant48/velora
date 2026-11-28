import { NavigatorScreenParams } from '@react-navigation/native';
import { MediaItem } from '../api/types';

export type MainTabParamList = {
  ExploreTab: undefined;
  SearchTab: undefined;
  // Activity tab added 28 Nov (member request: friends feed as a tab, no You tab).
  ActivityTab: undefined;
  // WatchlistTab: removed 21 Nov (Want is the unified watchlist); type kept
  // commented so restoring the tab is a one-line uncomment.
  // WatchlistTab: undefined;
  ProfileTab: undefined;
  DebugTab: undefined;
};

export type RootStackParamList = {
  MainTabs: NavigatorScreenParams<MainTabParamList>;
  Details: { item: MediaItem };
  TVCollection: { title: string; items: MediaItem[] };
  Genre: { genreId: number; genreName: string; mediaType?: 'movie' | 'tv' };
  Collection: { collectionId: number; collectionName: string };
  Auth: undefined;
  UserProfile: { username: string };
  // Stack route kept alongside the tab (Settings > Activity still lands here).
  Activity: undefined;
  Account: undefined;
  EditProfile: undefined;
  About: undefined;
  ImportMust: undefined;
};

