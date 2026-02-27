// ─────────────────────────────────────────────────────────────
// ZIPSA TypeScript Types
// ─────────────────────────────────────────────────────────────

/* ── Cat Types ─────────────────────────────────── */

export type CatGender   = 'M' | 'F' | 'UNKNOWN';
export type CatStatus   = 'available' | 'adopted' | 'hold';
export type CatSource   = 'abandoned' | 'breed_recommend' | 'user_cat';

export interface BaseCatCard {
  id:           string;
  name:         string;
  imageUrl?:    string;
  tags:         string[];          // e.g. ['얌전한', '실내형', '독립적']
  summary:      string;
  source:       CatSource;
}

export interface AbandonedCat extends BaseCatCard {
  source:       'abandoned';
  shelterName:  string;
  shelterAddr:  string;
  shelterPhone: string;
  gender:       CatGender;
  age:          string;            // e.g. '2살 추정'
  weight:       string;            // e.g. '3.5kg'
  neutered:     boolean;
  vaccinated:   boolean;
  noticeStart:  string;            // ISO date
  noticeEnd:    string;
  status:       CatStatus;
  specialNote?: string;
}

export interface BreedRecommendCat extends BaseCatCard {
  source:          'breed_recommend';
  breedKo:         string;
  breedEn:         string;
  energyLevel:     1 | 2 | 3 | 4 | 5;
  sheddingLevel:   1 | 2 | 3 | 4 | 5;
  childFriendly:   1 | 2 | 3 | 4 | 5;
  groomingNeeds:   1 | 2 | 3 | 4 | 5;
  originCountry:   string;
  avgLifespan:     string;
  matchScore?:     number;         // 0–100
}

export interface UserCat extends BaseCatCard {
  source:      'user_cat';
  ownerId:     string;
  breed?:      string;
  gender?:     CatGender;
  birthDate?:  string;
  memeText?:   string;
  photos:      CatPhoto[];
  createdAt:   string;
}

export interface CatPhoto {
  id:        string;
  url:       string;
  memeText?: string;
  createdAt: string;
}

/* ── Chat Types ─────────────────────────────────── */

export type AgentType = 'liaison' | 'matchmaker' | 'router';
export type MessageRole = 'user' | 'assistant';

export interface ChatMessage {
  id:         string;
  role:       MessageRole;
  content:    string;
  agentType?: AgentType;
  catCards?:  (AbandonedCat | BreedRecommendCat)[];
  timestamp:  string;
  isLoading?: boolean;
}

export interface ChatSession {
  id:          string;
  title:       string;
  lastMessage: string;
  agentType?:  AgentType;
  createdAt:   string;
  updatedAt:   string;
  messages:    ChatMessage[];
}

/* ── User Types ─────────────────────────────────── */

export type HousingType = 'apartment' | 'house' | 'studio' | 'share';
export type ExperienceLevel = 'none' | 'some' | 'experienced';

export interface UserPreferences {
  housingType:     HousingType;
  hasAllergy:      boolean;
  hasChildren:     boolean;
  hasOtherPets:    boolean;
  workFromHome:    boolean;
  preferredEnergy: 'calm' | 'moderate' | 'active';
  budget:          'low' | 'medium' | 'high';
  experience:      ExperienceLevel;
}

export interface UserProfile {
  id:           string;
  name:         string;
  email:        string;
  avatarUrl?:   string;
  provider:     'google' | 'kakao' | 'naver';
  preferences?: UserPreferences;
  userCats:     UserCat[];
  onboarded:    boolean;
  createdAt:    string;
}

/* ── API Types ─────────────────────────────────── */

export interface ApiResponse<T> {
  success: boolean;
  data:    T;
  message?: string;
}

export interface ChatRequest {
  sessionId?: string;
  message:    string;
  userId?:    string;
}

export interface ChatResponse {
  sessionId:   string;
  message:     ChatMessage;
  agentUsed:   AgentType;
}

/* ── Meme Generator Types ─────────────────────── */

export interface MemeResult {
  imageUrl:   string;
  memeText:   string;
  catMood:    string;
  catEmotion: string;
  hashtags:   string[];
}
