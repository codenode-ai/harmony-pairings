import { useState, useMemo } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Users, UserPlus, TrendingUp, RefreshCw, Heart, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { mockEmployees } from '@/data/mockData';
import { generateOptimalPairs } from '@/utils/matching';
import { EmployeeCard } from './EmployeeCard';
import { PairCard } from './PairCard';
import type { Pair } from '@/types/employee';

export const Dashboard = () => {
  const [employees] = useState(mockEmployees);
  const [pairs, setPairs] = useState<Pair[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const stats = useMemo(() => {
    const totalEmployees = employees.length;
    const pairedEmployees = pairs.filter(p => p.status === 'active').length * 2;
    const availableEmployees = totalEmployees - pairedEmployees;
    const avgRating = employees.reduce((acc, emp) => acc + emp.rating, 0) / totalEmployees;
    
    return {
      totalEmployees,
      pairedEmployees,
      availableEmployees,
      avgRating: avgRating.toFixed(1),
      activePairs: pairs.filter(p => p.status === 'active').length,
      suggestedPairs: pairs.filter(p => p.status === 'suggested').length
    };
  }, [employees, pairs]);

  const handleGeneratePairs = async () => {
    setIsGenerating(true);
    // Simular processamento
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const newPairs = generateOptimalPairs(employees);
    setPairs(newPairs);
    setIsGenerating(false);
  };

  const handleApprovePair = (pairId: string) => {
    setPairs(prev => prev.map(pair => 
      pair.id === pairId ? { ...pair, status: 'active' as const } : pair
    ));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-hero text-white">
        <div className="container mx-auto px-6 py-12">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Sistema de Matching para Limpeza</h1>
              <p className="text-white/90">Formação inteligente de duplas baseada em perfis psicológicos</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold">{stats.totalEmployees}</div>
              <div className="text-white/90">Funcionárias</div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Cards de estatísticas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 bg-gradient-card shadow-soft">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.availableEmployees}</p>
                <p className="text-sm text-muted-foreground">Disponíveis</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-card shadow-soft">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-secondary rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-secondary-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.activePairs}</p>
                <p className="text-sm text-muted-foreground">Duplas Ativas</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-card shadow-soft">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <UserPlus className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.suggestedPairs}</p>
                <p className="text-sm text-muted-foreground">Sugestões</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-card shadow-soft">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.avgRating}</p>
                <p className="text-sm text-muted-foreground">Rating Médio</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Botões de ação */}
        <div className="flex justify-center gap-4 mb-8">
          <Link to="/tests">
            <Button variant="outline" className="text-lg px-6 py-3">
              <FileText className="w-5 h-5 mr-2" />
              Gerenciar Testes
            </Button>
          </Link>
          <Link to="/register">
            <Button variant="outline" className="text-lg px-6 py-3">
              <UserPlus className="w-5 h-5 mr-2" />
              Nova Funcionária
            </Button>
          </Link>
          <Button 
            onClick={handleGeneratePairs}
            disabled={isGenerating}
            className="bg-gradient-primary hover:bg-gradient-secondary text-lg px-8 py-6 shadow-medium"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                Analisando Perfis...
              </>
            ) : (
              <>
                <Users className="w-5 h-5 mr-2" />
                Gerar Duplas Inteligentes
              </>
            )}
          </Button>
        </div>

        {/* Conteúdo principal */}
        <Tabs defaultValue="pairs" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="pairs" className="flex items-center gap-2">
              <Heart className="w-4 h-4" />
              Duplas ({pairs.length})
            </TabsTrigger>
            <TabsTrigger value="employees" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Funcionárias ({employees.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pairs" className="space-y-6">
            {pairs.length === 0 ? (
              <Card className="p-12 text-center bg-gradient-card shadow-soft">
                <Users className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">Nenhuma dupla gerada</h3>
                <p className="text-muted-foreground mb-6">
                  Clique em "Gerar Duplas Inteligentes" para começar a análise de compatibilidade
                </p>
              </Card>
            ) : (
              <div className="space-y-6">
                {pairs
                  .sort((a, b) => b.compatibilityScore - a.compatibilityScore)
                  .map((pair) => (
                    <PairCard 
                      key={pair.id} 
                      pair={pair} 
                      onApprove={handleApprovePair}
                    />
                  ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="employees" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {employees.map((employee) => (
                <EmployeeCard key={employee.id} employee={employee} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};