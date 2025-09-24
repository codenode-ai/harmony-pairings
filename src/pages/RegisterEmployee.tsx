import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { ArrowLeft, Save, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from '@/hooks/use-toast';

const employeeSchema = z.object({
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
  age: z.number().min(18).max(70),
  experience: z.number().min(0).max(50),
  languages: z.array(z.string()).min(1, 'Selecione pelo menos um idioma'),
  dominance: z.number().min(1).max(10),
  influence: z.number().min(1).max(10),
  steadiness: z.number().min(1).max(10),
  compliance: z.number().min(1).max(10),
  extroversion: z.number().min(1).max(10),
  agreeableness: z.number().min(1).max(10),
  conscientiousness: z.number().min(1).max(10),
  emotionalStability: z.number().min(1).max(10),
  openness: z.number().min(1).max(10),
  choleric: z.number().min(1).max(10),
  sanguine: z.number().min(1).max(10),
  phlegmatic: z.number().min(1).max(10),
  melancholic: z.number().min(1).max(10),
  leadership: z.number().min(1).max(10),
  cooperation: z.number().min(1).max(10),
  autonomy: z.number().min(1).max(10),
  stressResilience: z.number().min(1).max(10),
  organization: z.number().min(1).max(10),
  agility: z.number().min(1).max(10),
  flexibility: z.number().min(1).max(10),
  motivationType: z.enum(['recognition', 'stability', 'compensation', 'growth']),
  selfControl: z.number().min(1).max(10),
  empathy: z.number().min(1).max(10),
  frustrationTolerance: z.number().min(1).max(10),
  optimismLevel: z.number().min(1).max(10),
  groupRole: z.enum(['drive', 'help', 'neutral']),
  communicationStyle: z.enum(['direct', 'diplomatic', 'reserved']),
  workingPace: z.enum(['fast', 'moderate', 'detailed']),
  conflictResolution: z.enum(['assertive', 'collaborative', 'accommodating']),
  popularityScore: z.number().min(1).max(10),
  isolationLevel: z.number().min(1).max(10),
  centralityRole: z.number().min(1).max(10),
  preferredHouseTypes: z.array(z.enum(['large', 'small', 'family', 'commercial'])),
  clientInteraction: z.enum(['demanding', 'flexible', 'mixed']),
  routinePreference: z.enum(['dynamic', 'stable', 'mixed']),
  specialEnvironments: z.array(z.enum(['children', 'elderly', 'pets'])),
  workPriority: z.enum(['speed', 'detail', 'balanced'])
});

type EmployeeFormData = z.infer<typeof employeeSchema>;

const SliderField = ({ 
  label, 
  value, 
  onChange, 
  description 
}: { 
  label: string; 
  value: number[]; 
  onChange: (value: number[]) => void;
  description?: string;
}) => (
  <div className="space-y-2">
    <Label className="text-sm font-medium">{label}</Label>
    {description && <p className="text-xs text-muted-foreground">{description}</p>}
    <div className="px-3">
      <Slider
        value={value}
        onValueChange={onChange}
        max={10}
        min={1}
        step={1}
        className="py-4"
      />
      <div className="flex justify-between text-xs text-muted-foreground mt-1">
        <span>1 - Baixo</span>
        <span className="font-medium">{value[0]}</span>
        <span>10 - Alto</span>
      </div>
    </div>
  </div>
);

export const RegisterEmployee = () => {
  const form = useForm<EmployeeFormData>({
    resolver: zodResolver(employeeSchema),
    defaultValues: {
      age: 25,
      experience: 1,
      languages: [],
      dominance: 5, influence: 5, steadiness: 5, compliance: 5,
      extroversion: 5, agreeableness: 5, conscientiousness: 5, emotionalStability: 5, openness: 5,
      choleric: 5, sanguine: 5, phlegmatic: 5, melancholic: 5,
      leadership: 5, cooperation: 5, autonomy: 5, stressResilience: 5, organization: 5, agility: 5, flexibility: 5,
      selfControl: 5, empathy: 5, frustrationTolerance: 5, optimismLevel: 5,
      popularityScore: 5, isolationLevel: 5, centralityRole: 5,
      preferredHouseTypes: [], specialEnvironments: []
    }
  });

  const onSubmit = (data: EmployeeFormData) => {
    console.log('Employee data:', data);
    toast({
      title: "Funcionária cadastrada!",
      description: "Os dados foram salvos com sucesso.",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-soft">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Link to="/">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Cadastrar Funcionária</h1>
              <p className="text-muted-foreground">Complete os testes psicológicos e sociométricos</p>
            </div>
          </div>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <Tabs defaultValue="basic" className="w-full">
              <TabsList className="grid w-full grid-cols-6">
                <TabsTrigger value="basic">Básico</TabsTrigger>
                <TabsTrigger value="disc">DISC</TabsTrigger>
                <TabsTrigger value="bigfive">Big Five</TabsTrigger>
                <TabsTrigger value="temperament">Temperamento</TabsTrigger>
                <TabsTrigger value="behavioral">Comportamental</TabsTrigger>
                <TabsTrigger value="social">Social</TabsTrigger>
              </TabsList>

              <TabsContent value="basic">
                <Card className="p-6 bg-gradient-card shadow-soft">
                  <h3 className="text-lg font-semibold mb-4">Dados Básicos</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nome Completo</FormLabel>
                          <FormControl>
                            <Input placeholder="Digite o nome" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="age"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Idade</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              {...field} 
                              onChange={(e) => field.onChange(Number(e.target.value))}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="experience"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Anos de Experiência</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              {...field} 
                              onChange={(e) => field.onChange(Number(e.target.value))}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <div className="space-y-3">
                      <Label>Idiomas</Label>
                      <div className="grid grid-cols-2 gap-2">
                        {['Português', 'Inglês', 'Espanhol', 'Francês'].map((lang) => (
                          <FormField
                            key={lang}
                            control={form.control}
                            name="languages"
                            render={({ field }) => (
                              <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                <FormControl>
                                  <Checkbox
                                    checked={field.value?.includes(lang)}
                                    onCheckedChange={(checked) => {
                                      const updatedValue = checked
                                        ? [...(field.value || []), lang]
                                        : (field.value || []).filter((value) => value !== lang);
                                      field.onChange(updatedValue);
                                    }}
                                  />
                                </FormControl>
                                <FormLabel className="text-sm font-normal">{lang}</FormLabel>
                              </FormItem>
                            )}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="disc">
                <Card className="p-6 bg-gradient-card shadow-soft">
                  <h3 className="text-lg font-semibold mb-4">Perfil DISC</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="dominance"
                      render={({ field }) => (
                        <SliderField
                          label="Dominância"
                          description="Tendência a liderar e tomar decisões"
                          value={[field.value]}
                          onChange={(value) => field.onChange(value[0])}
                        />
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="influence"
                      render={({ field }) => (
                        <SliderField
                          label="Influência"
                          description="Capacidade de persuadir e inspirar"
                          value={[field.value]}
                          onChange={(value) => field.onChange(value[0])}
                        />
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="steadiness"
                      render={({ field }) => (
                        <SliderField
                          label="Estabilidade"
                          description="Preferência por rotina e estabilidade"
                          value={[field.value]}
                          onChange={(value) => field.onChange(value[0])}
                        />
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="compliance"
                      render={({ field }) => (
                        <SliderField
                          label="Conformidade"
                          description="Atenção a regras e procedimentos"
                          value={[field.value]}
                          onChange={(value) => field.onChange(value[0])}
                        />
                      )}
                    />
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="bigfive">
                <Card className="p-6 bg-gradient-card shadow-soft">
                  <h3 className="text-lg font-semibold mb-4">Big Five</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    {[
                      { name: 'extroversion' as const, label: 'Extroversão', desc: 'Sociabilidade e energia' },
                      { name: 'agreeableness' as const, label: 'Amabilidade', desc: 'Cooperação e confiança' },
                      { name: 'conscientiousness' as const, label: 'Conscienciosidade', desc: 'Organização e disciplina' },
                      { name: 'emotionalStability' as const, label: 'Estabilidade Emocional', desc: 'Controle emocional' },
                      { name: 'openness' as const, label: 'Abertura', desc: 'Criatividade e curiosidade' }
                    ].map((trait) => (
                      <FormField
                        key={trait.name}
                        control={form.control}
                        name={trait.name}
                        render={({ field }) => (
                          <SliderField
                            label={trait.label}
                            description={trait.desc}
                            value={[field.value]}
                            onChange={(value) => field.onChange(value[0])}
                          />
                        )}
                      />
                    ))}
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="temperament">
                <Card className="p-6 bg-gradient-card shadow-soft">
                  <h3 className="text-lg font-semibold mb-4">Temperamentos Clássicos</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    {[
                      { name: 'choleric' as const, label: 'Colérico', desc: 'Energia, ambição, liderança' },
                      { name: 'sanguine' as const, label: 'Sanguíneo', desc: 'Otimismo, sociabilidade' },
                      { name: 'phlegmatic' as const, label: 'Fleumático', desc: 'Calma, estabilidade' },
                      { name: 'melancholic' as const, label: 'Melancólico', desc: 'Reflexão, perfeccionismo' }
                    ].map((temp) => (
                      <FormField
                        key={temp.name}
                        control={form.control}
                        name={temp.name}
                        render={({ field }) => (
                          <SliderField
                            label={temp.label}
                            description={temp.desc}
                            value={[field.value]}
                            onChange={(value) => field.onChange(value[0])}
                          />
                        )}
                      />
                    ))}
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="behavioral">
                <Card className="p-6 bg-gradient-card shadow-soft">
                  <h3 className="text-lg font-semibold mb-4">Traços Comportamentais</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    {[
                      { name: 'leadership' as const, label: 'Liderança' },
                      { name: 'cooperation' as const, label: 'Cooperação' },
                      { name: 'autonomy' as const, label: 'Autonomia' },
                      { name: 'stressResilience' as const, label: 'Resiliência ao Estresse' },
                      { name: 'organization' as const, label: 'Organização' },
                      { name: 'agility' as const, label: 'Agilidade' },
                      { name: 'flexibility' as const, label: 'Flexibilidade' },
                      { name: 'selfControl' as const, label: 'Autocontrole' },
                      { name: 'empathy' as const, label: 'Empatia' },
                      { name: 'frustrationTolerance' as const, label: 'Tolerância à Frustração' }
                    ].map((trait) => (
                      <FormField
                        key={trait.name}
                        control={form.control}
                        name={trait.name}
                        render={({ field }) => (
                          <SliderField
                            label={trait.label}
                            value={[field.value]}
                            onChange={(value) => field.onChange(value[0])}
                          />
                        )}
                      />
                    ))}
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="social">
                <Card className="p-6 bg-gradient-card shadow-soft">
                  <h3 className="text-lg font-semibold mb-4">Características Sociométricas</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="groupRole"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Papel no Grupo</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Selecione o papel" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="drive">Drive (Liderança)</SelectItem>
                              <SelectItem value="help">Help (Apoio)</SelectItem>
                              <SelectItem value="neutral">Neutro</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="communicationStyle"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Estilo de Comunicação</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Selecione o estilo" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="direct">Direta</SelectItem>
                              <SelectItem value="diplomatic">Diplomática</SelectItem>
                              <SelectItem value="reserved">Reservada</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </Card>
              </TabsContent>
            </Tabs>

            <div className="flex justify-end gap-4">
              <Link to="/">
                <Button variant="outline">Cancelar</Button>
              </Link>
              <Button type="submit" className="bg-gradient-primary hover:bg-gradient-secondary">
                <Save className="w-4 h-4 mr-2" />
                Salvar Funcionária
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
};