import { Employee, Pair, PsychologicalProfile, SociometricData } from '@/types/employee';

export const calculateCompatibility = (emp1: Employee, emp2: Employee): { score: number; reasons: string[] } => {
  const reasons: string[] = [];
  let totalScore = 0;
  let factors = 0;

  // Análise do perfil psicológico
  const psychScore = calculatePsychologicalCompatibility(emp1.psychologicalProfile, emp2.psychologicalProfile);
  totalScore += psychScore.score;
  factors++;
  if (psychScore.reason) reasons.push(psychScore.reason);

  // Análise sociométrica
  const socioScore = calculateSociometricCompatibility(emp1.sociometricData, emp2.sociometricData);
  totalScore += socioScore.score;
  factors++;
  if (socioScore.reason) reasons.push(socioScore.reason);

  // Diferença de experiência
  const expDiff = Math.abs(emp1.experience - emp2.experience);
  if (expDiff <= 2) {
    totalScore += 85;
    reasons.push('Níveis de experiência similares');
  } else if (expDiff <= 5) {
    totalScore += 70;
    reasons.push('Experiências complementares');
  } else {
    totalScore += 50;
    reasons.push('Grande diferença de experiência');
  }
  factors++;

  // Ratings similares
  const ratingDiff = Math.abs(emp1.rating - emp2.rating);
  if (ratingDiff <= 0.5) {
    totalScore += 90;
    reasons.push('Avaliações de desempenho similares');
  } else if (ratingDiff <= 1) {
    totalScore += 75;
  } else {
    totalScore += 60;
  }
  factors++;

  return {
    score: Math.round(totalScore / factors),
    reasons
  };
};

const calculatePsychologicalCompatibility = (p1: PsychologicalProfile, p2: PsychologicalProfile) => {
  let score = 0;
  let reason = '';

  // Extroversão: uma moderada e uma mais extrovertida funciona bem
  const extDiff = Math.abs(p1.bigFive.extroversion - p2.bigFive.extroversion);
  if (extDiff >= 2 && extDiff <= 4) {
    score += 85;
    reason = 'Níveis complementares de extroversão';
  } else if (extDiff <= 2) {
    score += 75;
    reason = 'Personalidades similares';
  } else {
    score += 60;
  }

  // Conscienciosidade: ambas devem ser altas para trabalho de limpeza
  const avgConsc = (p1.bigFive.conscientiousness + p2.bigFive.conscientiousness) / 2;
  if (avgConsc >= 8) {
    score += 90;
    reason += ', alta conscienciosidade em ambas';
  } else if (avgConsc >= 6) {
    score += 75;
  } else {
    score += 50;
  }

  // Agradabilidade: importante para trabalhar em dupla
  const avgAgree = (p1.bigFive.agreeableness + p2.bigFive.agreeableness) / 2;
  if (avgAgree >= 7) {
    score += 85;
    reason += ', boa capacidade de trabalho em equipe';
  } else if (avgAgree >= 5) {
    score += 70;
  } else {
    score += 55;
  }

  return { score: Math.round(score / 3), reason };
};

const calculateSociometricCompatibility = (s1: SociometricData, s2: SociometricData) => {
  let score = 0;
  let reason = '';

  // Estilos de comunicação complementares
  if (s1.communicationStyle !== s2.communicationStyle) {
    score += 80;
    reason = 'Estilos de comunicação complementares';
  } else {
    score += 70;
    reason = 'Estilos de comunicação similares';
  }

  // Ritmo de trabalho
  if (s1.workingPace === s2.workingPace) {
    score += 90;
    reason += ', ritmo de trabalho compatível';
  } else {
    score += 65;
    reason += ', ritmos diferentes de trabalho';
  }

  // Resolução de conflitos
  if (s1.conflictResolution === 'collaborative' || s2.conflictResolution === 'collaborative') {
    score += 85;
    reason += ', boa gestão de conflitos';
  } else {
    score += 70;
  }

  return { score: Math.round(score / 3), reason };
};

export const generateOptimalPairs = (employees: Employee[]): Pair[] => {
  const availableEmployees = employees.filter(emp => !emp.currentPartner);
  const pairs: Pair[] = [];
  const used = new Set<string>();

  // Calcular todas as combinações possíveis
  const combinations: { emp1: Employee; emp2: Employee; compatibility: { score: number; reasons: string[] } }[] = [];
  
  for (let i = 0; i < availableEmployees.length; i++) {
    for (let j = i + 1; j < availableEmployees.length; j++) {
      const emp1 = availableEmployees[i];
      const emp2 = availableEmployees[j];
      const compatibility = calculateCompatibility(emp1, emp2);
      combinations.push({ emp1, emp2, compatibility });
    }
  }

  // Ordenar por compatibilidade
  combinations.sort((a, b) => b.compatibility.score - a.compatibility.score);

  // Formar duplas com melhor compatibilidade
  for (const combo of combinations) {
    if (!used.has(combo.emp1.id) && !used.has(combo.emp2.id)) {
      pairs.push({
        id: `pair-${pairs.length + 1}`,
        employee1: combo.emp1,
        employee2: combo.emp2,
        compatibilityScore: combo.compatibility.score,
        reasons: combo.compatibility.reasons,
        status: 'suggested',
        createdAt: new Date()
      });
      used.add(combo.emp1.id);
      used.add(combo.emp2.id);
    }
  }

  return pairs;
};