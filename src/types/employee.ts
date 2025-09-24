// DISC Profile
export interface DISCProfile {
  dominance: number; // 1-10
  influence: number; // 1-10
  steadiness: number; // 1-10
  compliance: number; // 1-10
}

// Big Five Profile
export interface BigFiveProfile {
  extroversion: number; // 1-10
  agreeableness: number; // 1-10
  conscientiousness: number; // 1-10
  emotionalStability: number; // 1-10
  openness: number; // 1-10
}

// Classical Temperaments
export interface TemperamentProfile {
  choleric: number; // 1-10
  sanguine: number; // 1-10
  phlegmatic: number; // 1-10
  melancholic: number; // 1-10
}

// Behavioral Traits
export interface BehavioralTraits {
  leadership: number; // 1-10
  cooperation: number; // 1-10
  autonomy: number; // 1-10
  stressResilience: number; // 1-10
  organization: number; // 1-10
  agility: number; // 1-10
  flexibility: number; // 1-10
  motivationType: 'recognition' | 'stability' | 'compensation' | 'growth';
}

// Emotional Factors
export interface EmotionalFactors {
  selfControl: number; // 1-10
  empathy: number; // 1-10
  frustrationTolerance: number; // 1-10
  optimismLevel: number; // 1-10 (1=pessimistic, 10=optimistic)
}

// Comprehensive Psychological Profile
export interface PsychologicalProfile {
  disc: DISCProfile;
  bigFive: BigFiveProfile;
  temperament: TemperamentProfile;
  behavioral: BehavioralTraits;
  emotional: EmotionalFactors;
}

export interface SociometricData {
  // Positive preferences
  preferredCoworkers: string[];
  trustedColleagues: string[];
  
  // Negative preferences  
  avoidedCoworkers: string[];
  conflictRelations: string[];
  
  // Network indicators
  popularityScore: number; // 1-10
  isolationLevel: number; // 1-10
  centralityRole: number; // 1-10
  
  // Group role
  groupRole: 'drive' | 'help' | 'neutral';
  
  // Communication & work style
  communicationStyle: 'direct' | 'diplomatic' | 'reserved';
  workingPace: 'fast' | 'moderate' | 'detailed';
  conflictResolution: 'assertive' | 'collaborative' | 'accommodating';
}

export interface ContextualCharacteristics {
  preferredHouseTypes: ('large' | 'small' | 'family' | 'commercial')[];
  clientInteraction: 'demanding' | 'flexible' | 'mixed';
  routinePreference: 'dynamic' | 'stable' | 'mixed';
  specialEnvironments: ('children' | 'elderly' | 'pets')[];
  workPriority: 'speed' | 'detail' | 'balanced';
}

export interface Employee {
  id: string;
  name: string;
  age: number;
  experience: number; // anos de experiência
  languages: string[];
  avatar?: string;
  psychologicalProfile: PsychologicalProfile;
  sociometricData: SociometricData;
  contextualCharacteristics: ContextualCharacteristics;
  availability: string[];
  currentPartner?: string;
  rating: number; // 1-5 rating média
}

export interface Pair {
  id: string;
  employee1: Employee;
  employee2: Employee;
  compatibilityScore: number;
  reasons: string[];
  status: 'active' | 'suggested' | 'inactive';
  createdAt: Date;
}