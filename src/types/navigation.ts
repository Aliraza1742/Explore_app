export type RootStackParamList = {
  MainTabs: undefined;
  DestinationDetails: { id: string; name: string };
  Login: undefined;        // Add this
  Register: undefined; 
};

export type MainTabParamList = {
  Home: undefined;
  ProfileTab: undefined;
};

export type DrawerParamList = {
  Profile: undefined;
  Settings: undefined;
  Favorites: undefined
};
