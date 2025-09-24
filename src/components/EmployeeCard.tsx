import { Employee } from '@/types/employee';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, User, Clock, TrendingUp } from 'lucide-react';

interface EmployeeCardProps {
  employee: Employee;
  className?: string;
}

export const EmployeeCard = ({ employee, className }: EmployeeCardProps) => {
  const getPersonalityTraits = () => {
    const traits = [];
    if (employee.psychologicalProfile.bigFive.extroversion >= 7) traits.push('Extrovertida');
    if (employee.psychologicalProfile.bigFive.agreeableness >= 8) traits.push('Colaborativa');
    if (employee.psychologicalProfile.bigFive.conscientiousness >= 8) traits.push('Organizada');
    if (employee.psychologicalProfile.bigFive.emotionalStability >= 8) traits.push('Estável');
    return traits.slice(0, 2);
  };

  const getWorkingStyle = () => {
    const { communicationStyle, workingPace } = employee.sociometricData;
    return `${communicationStyle === 'direct' ? 'Direta' : communicationStyle === 'diplomatic' ? 'Diplomática' : 'Reservada'} • ${workingPace === 'fast' ? 'Rápida' : workingPace === 'detailed' ? 'Detalhista' : 'Moderada'}`;
  };

  return (
    <Card className={`p-6 bg-gradient-card shadow-soft hover:shadow-medium transition-all duration-300 ${className}`}>
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold">
          {employee.avatar ? (
            <img src={employee.avatar} alt={employee.name} className="w-full h-full rounded-full object-cover" />
          ) : (
            <User className="w-6 h-6" />
          )}
        </div>
        
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-foreground">{employee.name}</h3>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">{employee.rating}</span>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{employee.age} anos</span>
              </div>
              <div className="flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                <span>{employee.experience} anos exp.</span>
              </div>
            </div>
            
            <p className="text-sm text-muted-foreground">{getWorkingStyle()}</p>
            
            <div className="flex flex-wrap gap-1">
              {getPersonalityTraits().map((trait) => (
                <Badge key={trait} variant="secondary" className="text-xs">
                  {trait}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};