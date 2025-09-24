import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "@/hooks/use-toast";
import { ArrowLeft, ArrowRight, Check, User } from "lucide-react";

interface TestQuestion {
  id: string;
  section: string;
  type: 'slider' | 'radio' | 'checkbox' | 'text';
  question: string;
  options?: string[];
  min?: number;
  max?: number;
  required: boolean;
}

const mockQuestions: TestQuestion[] = [
  // Dados Básicos
  { id: "name", section: "Dados Básicos", type: "text", question: "Nome completo", required: true },
  { id: "age", section: "Dados Básicos", type: "text", question: "Idade", required: true },
  { id: "experience", section: "Dados Básicos", type: "text", question: "Anos de experiência em limpeza", required: true },
  
  // DISC
  { id: "disc_dominance", section: "DISC", type: "slider", question: "Dominância: Eu gosto de estar no controle e tomar decisões rapidamente", min: 1, max: 10, required: true },
  { id: "disc_influence", section: "DISC", type: "slider", question: "Influência: Eu sou sociável e gosto de convencer outras pessoas", min: 1, max: 10, required: true },
  { id: "disc_steadiness", section: "DISC", type: "slider", question: "Estabilidade: Eu prefiro rotinas consistentes e ambientes previsíveis", min: 1, max: 10, required: true },
  { id: "disc_compliance", section: "DISC", type: "slider", question: "Conformidade: Eu sigo regras e procedimentos cuidadosamente", min: 1, max: 10, required: true },
  
  // Big Five
  { id: "big5_extroversion", section: "Big Five", type: "slider", question: "Extroversão: Eu sou uma pessoa extrovertida e energética", min: 1, max: 10, required: true },
  { id: "big5_agreeableness", section: "Big Five", type: "slider", question: "Amabilidade: Eu sou simpática e confio nas pessoas", min: 1, max: 10, required: true },
  { id: "big5_conscientiousness", section: "Big Five", type: "slider", question: "Conscienciosidade: Eu sou organizada e responsável", min: 1, max: 10, required: true },
  
  // Traços Comportamentais
  { id: "behavioral_leadership", section: "Traços Comportamentais", type: "slider", question: "Liderança: Eu naturalmente assumo a liderança em grupos", min: 1, max: 10, required: true },
  { id: "behavioral_cooperation", section: "Traços Comportamentais", type: "slider", question: "Cooperação: Eu trabalho bem em equipe", min: 1, max: 10, required: true },
  
  // Sociométrico
  { id: "group_role", section: "Sociométrico", type: "radio", question: "Em um grupo de trabalho, eu geralmente:", 
    options: ["Lidero e organizo (Drive)", "Apoio e ajudo (Help)", "Mantenho neutralidade"], required: true },
  { id: "communication_style", section: "Sociométrico", type: "radio", question: "Meu estilo de comunicação é:", 
    options: ["Direto e objetivo", "Diplomático e cuidadoso", "Reservado e observador"], required: true }
];

export function TakeTest() {
  const { testId } = useParams();
  const [currentSection, setCurrentSection] = useState(0);
  const [responses, setResponses] = useState<Record<string, any>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const sections = Array.from(new Set(mockQuestions.map(q => q.section)));
  const currentSectionQuestions = mockQuestions.filter(q => q.section === sections[currentSection]);
  const progress = ((currentSection + 1) / sections.length) * 100;

  const handleResponseChange = (questionId: string, value: any) => {
    setResponses(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  const canProceed = () => {
    return currentSectionQuestions.every(q => 
      !q.required || responses[q.id] !== undefined
    );
  };

  const handleNext = () => {
    if (currentSection < sections.length - 1) {
      setCurrentSection(prev => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const handlePrevious = () => {
    if (currentSection > 0) {
      setCurrentSection(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    // Simulando envio
    setTimeout(() => {
      setIsSubmitted(true);
      toast({
        title: "Teste concluído!",
        description: "Suas respostas foram enviadas com sucesso.",
      });
    }, 1000);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <Card className="max-w-md w-full text-center">
          <CardHeader>
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="h-8 w-8 text-green-600" />
            </div>
            <CardTitle>Teste Concluído!</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Obrigado por completar o teste psicológico. Suas respostas foram enviadas e seu perfil será atualizado em breve.
            </p>
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-sm">
                <strong>Próximos passos:</strong><br />
                • Análise do perfil psicológico<br />
                • Identificação de compatibilidades<br />
                • Formação de duplas ideais
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <User className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Avaliação Psicológica</h1>
              <p className="text-muted-foreground">Teste ID: {testId}</p>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Seção {currentSection + 1} de {sections.length}: {sections[currentSection]}</span>
              <span>{Math.round(progress)}% concluído</span>
            </div>
            <Progress value={progress} className="w-full" />
          </div>
        </div>

        {/* Questions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Badge variant="outline">{sections[currentSection]}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {currentSectionQuestions.map((question) => (
              <div key={question.id} className="space-y-3">
                <Label className="text-base font-medium">
                  {question.question}
                  {question.required && <span className="text-destructive ml-1">*</span>}
                </Label>

                {question.type === 'text' && (
                  <Input
                    value={responses[question.id] || ''}
                    onChange={(e) => handleResponseChange(question.id, e.target.value)}
                    placeholder="Digite sua resposta..."
                  />
                )}

                {question.type === 'slider' && (
                  <div className="space-y-2">
                    <Slider
                      value={[responses[question.id] || 5]}
                      onValueChange={(values) => handleResponseChange(question.id, values[0])}
                      max={question.max || 10}
                      min={question.min || 1}
                      step={1}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Discordo totalmente ({question.min || 1})</span>
                      <span className="font-medium">Valor: {responses[question.id] || 5}</span>
                      <span>Concordo totalmente ({question.max || 10})</span>
                    </div>
                  </div>
                )}

                {question.type === 'radio' && question.options && (
                  <RadioGroup
                    value={responses[question.id] || ''}
                    onValueChange={(value) => handleResponseChange(question.id, value)}
                  >
                    {question.options.map((option, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <RadioGroupItem value={option} id={`${question.id}-${index}`} />
                        <Label htmlFor={`${question.id}-${index}`}>{option}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between mt-6">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentSection === 0}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Anterior
          </Button>
          
          <Button
            onClick={handleNext}
            disabled={!canProceed()}
          >
            {currentSection === sections.length - 1 ? 'Finalizar' : 'Próximo'}
            {currentSection !== sections.length - 1 && <ArrowRight className="h-4 w-4 ml-2" />}
          </Button>
        </div>
      </div>
    </div>
  );
}