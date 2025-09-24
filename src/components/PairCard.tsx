import { Pair } from '@/types/employee';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Users, ArrowRight, CheckCircle, Heart } from 'lucide-react';
import { EmployeeCard } from './EmployeeCard';

interface PairCardProps {
  pair: Pair;
  onApprove?: (pairId: string) => void;
  className?: string;
}

export const PairCard = ({ pair, onApprove, className }: PairCardProps) => {
  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-success';
    if (score >= 70) return 'text-primary';
    return 'text-orange-500';
  };

  const getScoreIcon = (score: number) => {
    if (score >= 85) return <Heart className="w-4 h-4 fill-current" />;
    if (score >= 70) return <CheckCircle className="w-4 h-4" />;
    return <Users className="w-4 h-4" />;
  };

  const getScoreText = (score: number) => {
    if (score >= 85) return 'Excelente';
    if (score >= 70) return 'Boa';
    return 'Moderada';
  };

  return (
    <Card className={`p-6 bg-gradient-card shadow-soft hover:shadow-medium transition-all duration-300 ${className}`}>
      <div className="space-y-6">
        {/* Header da dupla */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
              <Users className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Dupla Sugerida</h3>
              <p className="text-sm text-muted-foreground">ID: {pair.id}</p>
            </div>
          </div>
          
          <div className="text-right">
            <div className={`flex items-center gap-2 ${getScoreColor(pair.compatibilityScore)}`}>
              {getScoreIcon(pair.compatibilityScore)}
              <span className="font-bold text-lg">{pair.compatibilityScore}%</span>
            </div>
            <p className="text-sm text-muted-foreground">{getScoreText(pair.compatibilityScore)} compatibilidade</p>
          </div>
        </div>

        {/* Cards das funcionárias */}
        <div className="grid md:grid-cols-2 gap-4">
          <EmployeeCard employee={pair.employee1} />
          <div className="flex items-center justify-center md:hidden">
            <ArrowRight className="w-6 h-6 text-muted-foreground" />
          </div>
          <EmployeeCard employee={pair.employee2} />
        </div>

        {/* Razões da compatibilidade */}
        <div className="space-y-3">
          <h4 className="font-medium text-foreground">Fatores de Compatibilidade:</h4>
          <div className="space-y-2">
            {pair.reasons.map((reason, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full" />
                <span className="text-sm text-muted-foreground">{reason}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Status e ações */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <Badge 
            variant={pair.status === 'active' ? 'default' : pair.status === 'suggested' ? 'secondary' : 'outline'}
            className="capitalize"
          >
            {pair.status === 'active' ? 'Ativa' : pair.status === 'suggested' ? 'Sugerida' : 'Inativa'}
          </Badge>
          
          {pair.status === 'suggested' && onApprove && (
            <Button 
              onClick={() => onApprove(pair.id)}
              className="bg-gradient-primary hover:bg-gradient-secondary"
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Aprovar Dupla
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
};