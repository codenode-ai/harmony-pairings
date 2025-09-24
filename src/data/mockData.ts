import { Employee } from '@/types/employee';

export const mockEmployees: Employee[] = [
  {
    id: '1',
    name: 'Maria Silva',
    age: 28,
    experience: 3,
    languages: ['Português'],
    psychologicalProfile: {
      disc: {
        dominance: 6,
        influence: 8,
        steadiness: 7,
        compliance: 5
      },
      bigFive: {
        extroversion: 7,
        agreeableness: 9,
        conscientiousness: 8,
        emotionalStability: 7,
        openness: 6
      },
      temperament: {
        choleric: 3,
        sanguine: 8,
        phlegmatic: 6,
        melancholic: 3
      },
      behavioral: {
        leadership: 6,
        cooperation: 9,
        autonomy: 7,
        stressResilience: 7,
        organization: 8,
        agility: 7,
        flexibility: 8,
        motivationType: 'recognition'
      },
      emotional: {
        selfControl: 7,
        empathy: 9,
        frustrationTolerance: 8,
        optimismLevel: 8
      }
    },
    sociometricData: {
      preferredCoworkers: ['2'],
      trustedColleagues: ['2'],
      avoidedCoworkers: [],
      conflictRelations: [],
      popularityScore: 8,
      isolationLevel: 2,
      centralityRole: 7,
      groupRole: 'help',
      communicationStyle: 'diplomatic',
      workingPace: 'moderate',
      conflictResolution: 'collaborative'
    },
    contextualCharacteristics: {
      preferredHouseTypes: ['family', 'small'],
      clientInteraction: 'flexible',
      routinePreference: 'stable',
      specialEnvironments: ['children'],
      workPriority: 'balanced'
    },
    availability: ['monday', 'tuesday', 'wednesday', 'friday'],
    rating: 4.5
  },
  {
    id: '2',
    name: 'Ana Oliveira',
    age: 34,
    experience: 6,
    languages: ['Português', 'Inglês'],
    psychologicalProfile: {
      disc: {
        dominance: 8,
        influence: 6,
        steadiness: 7,
        compliance: 6
      },
      bigFive: {
        extroversion: 5,
        agreeableness: 8,
        conscientiousness: 9,
        emotionalStability: 8,
        openness: 7
      },
      temperament: {
        choleric: 7,
        sanguine: 4,
        phlegmatic: 7,
        melancholic: 2
      },
      behavioral: {
        leadership: 8,
        cooperation: 7,
        autonomy: 8,
        stressResilience: 8,
        organization: 9,
        agility: 7,
        flexibility: 6,
        motivationType: 'stability'
      },
      emotional: {
        selfControl: 8,
        empathy: 7,
        frustrationTolerance: 8,
        optimismLevel: 7
      }
    },
    sociometricData: {
      preferredCoworkers: ['1', '4'],
      trustedColleagues: ['1'],
      avoidedCoworkers: [],
      conflictRelations: [],
      popularityScore: 7,
      isolationLevel: 3,
      centralityRole: 8,
      groupRole: 'drive',
      communicationStyle: 'direct',
      workingPace: 'detailed',
      conflictResolution: 'assertive'
    },
    contextualCharacteristics: {
      preferredHouseTypes: ['large', 'commercial'],
      clientInteraction: 'demanding',
      routinePreference: 'dynamic',
      specialEnvironments: [],
      workPriority: 'detail'
    },
    availability: ['monday', 'tuesday', 'thursday', 'friday'],
    rating: 4.7
  }
];