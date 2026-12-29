export interface Game {
  id: number;
  age_ratings?: AgeRating[];
  aggregated_rating?: number;
  aggregated_rating_count?: number;
  alternative_names?: AlternativeName[];
  artworks?: Artwork[];
  bundles?: Game[];
  cover?: Cover;
  created_at?: number;
  dlcs?: Game[];
  expansions?: Game[];
  external_games?: ExternalGame[];
  first_release_date?: number;
  franchise?: Franchise;
  franchises?: Franchise[];
  game_engines?: GameEngine[];
  game_modes?: GameMode[];
  genres?: Genre[];
  hypes?: number;
  involved_companies?: InvolvedCompany[];
  keywords?: Keyword[];
  multiplayer_modes?: MultiplayerMode[];
  name?: string;
  parent_game?: Game;
  platforms?: Platform[];
  player_perspectives?: PlayerPerspective[];
  rating?: number;
  rating_count?: number;
  release_dates?: ReleaseDate[];
  screenshots?: Screenshot[];
  similar_games?: Game[];
  slug?: string;
  standalone_expansions?: Game[];
  storyline?: string;
  summary?: string;
  tags?: number[];
  themes?: Theme[];
  total_rating?: number;
  total_rating_count?: number;
  updated_at?: number;
  url?: string;
  version_parent?: Game;
  version_title?: string;
  videos?: GameVideo[];
  websites?: Website[];
  checksum?: string;
  remakes?: Game[];
  remasters?: Game[];
  expanded_games?: Game[];
  ports?: Game[];
  forks?: Game[];
  language_supports?: LanguageSupport[];
  game_localizations?: GameLocalization[];
  collections?: Collection[];
  game_status?: GameStatus;
  game_type?: GameType;
  executables?: Executable[];
  award_entries?: AwardEntry[];
}

interface AgeRating {
  id: number;
  rating_cover_url?: string;
  synopsis?: string;
  checksum?: string;
  organization?: AgeRatingOrganization;
  rating_category?: AgeRatingCategory;
  rating_content_descriptions?: AgeRatingContentDescriptionV2[];
}

interface AlternativeName {
  id: number;
  comment?: string;
  game?: Game;
  name?: string;
  checksum?: string;
}

interface Artwork {
  id: number;
  alpha_channel?: boolean;
  animated?: boolean;
  game?: Game;
  height?: number;
  image_id?: string;
  url?: string;
  width?: number;
  checksum?: string;
  image_type?: ImageType;
}

interface Cover {
  id: number;
  alpha_channel?: boolean;
  animated?: boolean;
  game?: Game;
  height?: number;
  image_id?: string;
  url?: string;
  width?: number;
  checksum?: string;
  game_localization?: GameLocalization;
  image_type?: ImageType;
}

interface ExternalGame {
  id: number;
  created_at?: number;
  game?: Game;
  name?: string;
  uid?: string;
  updated_at?: number;
  url?: string;
  year?: number;
  platform?: Platform;
  countries?: number[];
  checksum?: string;
  external_game_source?: ExternalGameSource;
  game_release_format?: GameReleaseFormat;
}

interface Franchise {
  id: number;
  created_at?: number;
  games?: Game[];
  name?: string;
  slug?: string;
  updated_at?: number;
  url?: string;
  checksum?: string;
}

interface GameEngine {
  id: number;
  companies?: Company[];
  created_at?: number;
  description?: string;
  logo?: GameEngineLogo;
  name?: string;
  platforms?: Platform[];
  slug?: string;
  updated_at?: number;
  url?: string;
  checksum?: string;
}

interface GameMode {
  id: number;
  created_at?: number;
  name?: string;
  slug?: string;
  updated_at?: number;
  url?: string;
  checksum?: string;
}

interface Genre {
  id: number;
  created_at?: number;
  name?: string;
  slug?: string;
  updated_at?: number;
  url?: string;
  checksum?: string;
}

interface InvolvedCompany {
  id: number;
  company?: Company;
  created_at?: number;
  developer?: boolean;
  game?: Game;
  porting?: boolean;
  publisher?: boolean;
  supporting?: boolean;
  updated_at?: number;
  checksum?: string;
}

interface Keyword {
  id: number;
  created_at?: number;
  name?: string;
  slug?: string;
  updated_at?: number;
  url?: string;
  checksum?: string;
}

interface MultiplayerMode {
  id: number;
  campaigncoop?: boolean;
  dropin?: boolean;
  game?: Game;
  lancoop?: boolean;
  offlinecoop?: boolean;
  offlinecoopmax?: number;
  offlinemax?: number;
  onlinecoop?: boolean;
  onlinecoopmax?: number;
  onlinemax?: number;
  platform?: Platform;
  splitscreen?: boolean;
  splitscreenonline?: boolean;
  checksum?: string;
}

interface Platform {
  id: number;
  abbreviation?: string;
  alternative_name?: string;
  created_at?: number;
  generation?: number;
  name?: string;
  platform_logo?: PlatformLogo;
  platform_family?: PlatformFamily;
  slug?: string;
  summary?: string;
  updated_at?: number;
  url?: string;
  versions?: PlatformVersion[];
  websites?: PlatformWebsite[];
  checksum?: string;
  platform_type?: PlatformType;
}

interface PlayerPerspective {
  id: number;
  created_at?: number;
  name?: string;
  slug?: string;
  updated_at?: number;
  url?: string;
  checksum?: string;
}

interface ReleaseDate {
  id: number;
  created_at?: number;
  date?: number;
  game?: Game;
  human?: string;
  m?: number;
  platform?: Platform;
  updated_at?: number;
  y?: number;
  checksum?: string;
  status?: ReleaseDateStatus;
  date_format?: DateFormat;
  release_region?: ReleaseDateRegion;
  d?: number;
}

interface Screenshot {
  id: number;
  alpha_channel?: boolean;
  animated?: boolean;
  game?: Game;
  height?: number;
  image_id?: string;
  url?: string;
  width?: number;
  checksum?: string;
}

interface Theme {
  id: number;
  created_at?: number;
  name?: string;
  slug?: string;
  updated_at?: number;
  url?: string;
  checksum?: string;
}

interface GameVideo {
  id: number;
  game?: Game;
  name?: string;
  video_id?: string;
  checksum?: string;
}

interface Website {
  id: number;
  game?: Game;
  trusted?: boolean;
  url?: string;
  checksum?: string;
  type?: WebsiteType;
}

interface LanguageSupport {
  id: number;
  game?: Game;
  language?: Language;
  language_support_type?: LanguageSupportType;
  created_at?: number;
  updated_at?: number;
  checksum?: string;
}

interface GameLocalization {
  id: number;
  name?: string;
  cover?: Cover;
  game?: Game;
  region?: Region;
  created_at?: number;
  updated_at?: number;
  checksum?: string;
}

interface Collection {
  id: number;
  created_at?: number;
  games?: Game[];
  name?: string;
  slug?: string;
  updated_at?: number;
  url?: string;
  checksum?: string;
  type?: CollectionType;
  as_parent_relations?: CollectionRelation[];
  as_child_relations?: CollectionRelation[];
}

interface GameStatus {
  id: number;
  status?: string;
  created_at?: number;
  updated_at?: number;
  checksum?: string;
}

interface GameType {
  id: number;
  type?: string;
  created_at?: number;
  updated_at?: number;
  checksum?: string;
}

interface Executable {
  id: number;
  game?: Game;
  name?: string;
  store?: string;
  platform?: Platform;
  file_path?: string;
  checksum?: string;
}

interface AwardEntry {
  id: number;
  award_category?: AwardCategory;
  game?: Game;
  winner?: boolean;
  created_at?: number;
  updated_at?: number;
  checksum?: string;
}

interface AgeRatingOrganization {
  id: number;
  name?: string;
  created_at?: number;
  updated_at?: number;
  checksum?: string;
}

interface AgeRatingCategory {
  id: number;
  rating?: string;
  organization?: AgeRatingOrganization;
  created_at?: number;
  updated_at?: number;
  checksum?: string;
}

interface AgeRatingContentDescriptionV2 {
  id: number;
  description?: string;
  organization?: AgeRatingOrganization;
  created_at?: number;
  updated_at?: number;
  checksum?: string;
  description_type?: AgeRatingContentDescriptionType;
}

interface ImageType {
  id: number;
  name?: string;
  created_at?: number;
  updated_at?: number;
  checksum?: string;
}

interface ExternalGameSource {
  id: number;
  name?: string;
  created_at?: number;
  updated_at?: number;
  checksum?: string;
}

interface GameReleaseFormat {
  id: number;
  format?: string;
  created_at?: number;
  updated_at?: number;
  checksum?: string;
}

interface Company {
  id: number;
  change_date?: number;
  changed_company_id?: Company;
  country?: number;
  created_at?: number;
  description?: string;
  developed?: Game[];
  logo?: CompanyLogo;
  name?: string;
  parent?: Company;
  published?: Game[];
  slug?: string;
  start_date?: number;
  updated_at?: number;
  url?: string;
  websites?: CompanyWebsite[];
  checksum?: string;
  status?: CompanyStatus;
  start_date_format?: DateFormat;
  change_date_format?: DateFormat;
  company_size?: CompanySize;
  company_type_histories?: CompanyTypeHistory[];
}

interface GameEngineLogo {
  id: number;
  alpha_channel?: boolean;
  animated?: boolean;
  height?: number;
  image_id?: string;
  url?: string;
  width?: number;
  checksum?: string;
}

interface PlatformLogo {
  id: number;
  alpha_channel?: boolean;
  animated?: boolean;
  height?: number;
  image_id?: string;
  url?: string;
  width?: number;
  checksum?: string;
}

interface PlatformFamily {
  id: number;
  name?: string;
  slug?: string;
  checksum?: string;
}

interface PlatformVersion {
  id: number;
  companies?: PlatformVersionCompany[];
  connectivity?: string;
  cpu?: string;
  graphics?: string;
  main_manufacturer?: PlatformVersionCompany;
  media?: string;
  memory?: string;
  name?: string;
  os?: string;
  output?: string;
  platform_logo?: PlatformLogo;
  platform_version_release_dates?: PlatformVersionReleaseDate[];
  resolutions?: string;
  slug?: string;
  sound?: string;
  storage?: string;
  summary?: string;
  url?: string;
  checksum?: string;
}

interface PlatformWebsite {
  id: number;
  trusted?: boolean;
  url?: string;
  checksum?: string;
  type?: WebsiteType;
}

interface PlatformType {
  id: number;
  name?: string;
  created_at?: number;
  updated_at?: number;
  checksum?: string;
}

interface ReleaseDateStatus {
  id: number;
  name?: string;
  description?: string;
  created_at?: number;
  updated_at?: number;
  checksum?: string;
}

interface DateFormat {
  id: number;
  format?: string;
  created_at?: number;
  updated_at?: number;
  checksum?: string;
}

interface ReleaseDateRegion {
  id: number;
  region?: string;
  created_at?: number;
  updated_at?: number;
  checksum?: string;
}

interface WebsiteType {
  id: number;
  type?: string;
  created_at?: number;
  updated_at?: number;
  checksum?: string;
}

interface Language {
  id: number;
  name?: string;
  native_name?: string;
  locale?: string;
  created_at?: number;
  updated_at?: number;
  checksum?: string;
}

interface LanguageSupportType {
  id: number;
  name?: string;
  created_at?: number;
  updated_at?: number;
  checksum?: string;
}

interface Region {
  id: number;
  name?: string;
  category?: string;
  identifier?: string;
  created_at?: number;
  updated_at?: number;
  checksum?: string;
}

interface CollectionType {
  id: number;
  name?: string;
  description?: string;
  updated_at?: number;
  created_at?: number;
  checksum?: string;
}

interface CollectionRelation {
  id: number;
  child_collection?: Collection;
  parent_collection?: Collection;
  type?: CollectionRelationType;
  updated_at?: number;
  created_at?: number;
  checksum?: string;
}

interface AwardCategory {
  id: number;
  award_ceremony?: AwardCeremony;
  award_category_type?: AwardCategoryType;
  award_category_icon?: AwardCategoryIcon;
  name?: string;
  voting_type?: number;
  created_at?: number;
  updated_at?: number;
  checksum?: string;
  award_entries?: AwardEntry[];
}

interface AgeRatingContentDescriptionType {
  id: number;
  slug?: string;
  name?: string;
  created_at?: number;
  updated_at?: number;
  checksum?: string;
}

interface CompanyLogo {
  id: number;
  alpha_channel?: boolean;
  animated?: boolean;
  height?: number;
  image_id?: string;
  url?: string;
  width?: number;
  checksum?: string;
}

interface CompanyWebsite {
  id: number;
  trusted?: boolean;
  url?: string;
  checksum?: string;
  type?: WebsiteType;
}

interface CompanyStatus {
  id: number;
  name?: string;
  created_at?: number;
  updated_at?: number;
  checksum?: string;
}

interface CompanySize {
  id: number;
  name?: string;
  created_at?: number;
  updated_at?: number;
  checksum?: string;
}

interface CompanyTypeHistory {
  id: number;
  company?: Company;
  company_type?: CompanyType;
  parent_company?: Company;
  created_at?: number;
  updated_at?: number;
  checksum?: string;
}

interface PlatformVersionCompany {
  id: number;
  comment?: string;
  company?: Company;
  developer?: boolean;
  manufacturer?: boolean;
  checksum?: string;
}

interface PlatformVersionReleaseDate {
  id: number;
  created_at?: number;
  date?: number;
  human?: string;
  m?: number;
  platform_version?: PlatformVersion;
  updated_at?: number;
  y?: number;
  checksum?: string;
  date_format?: DateFormat;
  release_region?: ReleaseDateRegion;
}

interface CollectionRelationType {
  id: number;
  name?: string;
  description?: string;
  allowed_child_type?: CollectionType;
  allowed_parent_type?: CollectionType;
  updated_at?: number;
  created_at?: number;
  checksum?: string;
}

interface AwardCeremony {
  id: number;
  event?: Event;
  award_series?: AwardSeries;
  created_at?: number;
  updated_at?: number;
  checksum?: string;
  award_categories?: AwardCategory[];
}

interface AwardCategoryType {
  id: number;
  name?: string;
  description?: string;
  slug?: string;
  award_category_type_icon?: AwardCategoryTypeIcon;
  created_at?: number;
  updated_at?: number;
  checksum?: string;
  award_categories?: AwardCategory[];
}

interface AwardCategoryIcon {
  id: number;
  award_category?: AwardCategory;
  alpha_channel?: boolean;
  animated?: boolean;
  height?: number;
  image_id?: string;
  url?: string;
  width?: number;
  created_at?: number;
  updated_at?: number;
  checksum?: string;
}

interface CompanyType {
  id: number;
  name?: string;
  created_at?: number;
  updated_at?: number;
  checksum?: string;
}

interface Event {
  id: number;
  name?: string;
  description?: string;
  slug?: string;
  event_logo?: EventLogo;
  start_time?: number;
  time_zone?: string;
  end_time?: number;
  live_stream_url?: string;
  games?: Game[];
  videos?: GameVideo[];
  event_networks?: EventNetwork[];
  created_at?: number;
  updated_at?: number;
  checksum?: string;
  award_ceremony?: AwardCeremony;
}

interface AwardSeries {
  id: number;
  name?: string;
  description?: string;
  slug?: string;
  created_at?: number;
  updated_at?: number;
  checksum?: string;
  award_ceremonies?: AwardCeremony[];
}

interface AwardCategoryTypeIcon {
  id: number;
  award_category_type?: AwardCategoryType;
  alpha_channel?: boolean;
  animated?: boolean;
  height?: number;
  image_id?: string;
  url?: string;
  width?: number;
  created_at?: number;
  updated_at?: number;
  checksum?: string;
}

interface EventLogo {
  id: number;
  event?: Event;
  alpha_channel?: boolean;
  animated?: boolean;
  height?: number;
  image_id?: string;
  url?: string;
  width?: number;
  created_at?: number;
  updated_at?: number;
  checksum?: string;
}

interface EventNetwork {
  id: number;
  event?: Event;
  url?: string;
  network_type?: NetworkType;
  created_at?: number;
  updated_at?: number;
  checksum?: string;
}

interface NetworkType {
  id: number;
  name?: string;
  event_networks?: EventNetwork[];
  created_at?: number;
  updated_at?: number;
  checksum?: string;
}
