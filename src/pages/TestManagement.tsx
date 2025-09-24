import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/hooks/use-toast";
import { Link2, Copy, Eye, Edit2, Trash2, Plus } from "lucide-react";

interface TestTemplate {
  id: string;
  name: string;
  description: string;
  sections: string[];
  status: 'draft' | 'active' | 'inactive';
  createdAt: Date;
  responses: number;
}

const mockTests: TestTemplate[] = [
  {
    id: "1",
    name: "Perfil Psicológico Completo",
    description: "Avaliação completa incluindo DISC, Big Five e Temperamentos",
    sections: ["DISC", "Big Five", "Temperamentos", "Traços Comportamentais"],
    status: "active",
    createdAt: new Date("2024-01-15"),
    responses: 12
  },
  {
    id: "2", 
    name: "Avaliação Sociométrica",
    description: "Teste focado em relações interpessoais e dinâmica de grupo",
    sections: ["Preferências de Trabalho", "Relações Interpessoais", "Papel no Grupo"],
    status: "active",
    createdAt: new Date("2024-01-20"),
    responses: 8
  }
];

export function TestManagement() {
  const [tests, setTests] = useState<TestTemplate[]>(mockTests);
  const [selectedTest, setSelectedTest] = useState<TestTemplate | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  const generateTestLink = (testId: string) => {
    const baseUrl = window.location.origin;
    return `${baseUrl}/test/${testId}`;
  };

  const copyTestLink = (testId: string) => {
    const link = generateTestLink(testId);
    navigator.clipboard.writeText(link);
    toast({
      title: "Link copiado!",
      description: "O link do teste foi copiado para a área de transferência.",
    });
  };

  const handleCreateTest = () => {
    setIsCreating(true);
    setSelectedTest(null);
  };

  const handleEditTest = (test: TestTemplate) => {
    setSelectedTest(test);
    setIsCreating(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'draft': return 'bg-yellow-500';
      case 'inactive': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Gerenciamento de Testes</h1>
            <p className="text-muted-foreground mt-2">
              Crie e gerencie testes psicológicos para suas funcionárias
            </p>
          </div>
          <Button onClick={handleCreateTest} className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Criar Novo Teste
          </Button>
        </div>

        <Tabs defaultValue="tests" className="space-y-6">
          <TabsList>
            <TabsTrigger value="tests">Meus Testes</TabsTrigger>
            <TabsTrigger value="editor">Editor de Teste</TabsTrigger>
            <TabsTrigger value="analytics">Estatísticas</TabsTrigger>
          </TabsList>

          <TabsContent value="tests" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {tests.map((test) => (
                <Card key={test.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <CardTitle className="text-lg">{test.name}</CardTitle>
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className={`${getStatusColor(test.status)} text-white`}>
                            {test.status}
                          </Badge>
                          <span className="text-sm text-muted-foreground">
                            {test.responses} respostas
                          </span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {test.description}
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="space-y-2">
                      <Label className="text-xs font-medium">Seções do Teste:</Label>
                      <div className="flex flex-wrap gap-1">
                        {test.sections.map((section, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {section}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex gap-2 pt-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => copyTestLink(test.id)}
                        className="flex-1"
                      >
                        <Link2 className="h-3 w-3 mr-1" />
                        Link
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.open(`/test/${test.id}`, '_blank')}
                      >
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditTest(test)}
                      >
                        <Edit2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="editor" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>
                  {isCreating ? "Criar Novo Teste" : selectedTest ? "Editar Teste" : "Selecione um teste para editar"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {(isCreating || selectedTest) && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="testName">Nome do Teste</Label>
                        <Input
                          id="testName"
                          placeholder="Ex: Perfil Psicológico Completo"
                          defaultValue={selectedTest?.name || ""}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="testStatus">Status</Label>
                        <select
                          id="testStatus"
                          className="w-full px-3 py-2 border border-input bg-background rounded-md"
                          defaultValue={selectedTest?.status || "draft"}
                        >
                          <option value="draft">Rascunho</option>
                          <option value="active">Ativo</option>
                          <option value="inactive">Inativo</option>
                        </select>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="testDescription">Descrição</Label>
                      <Textarea
                        id="testDescription"
                        placeholder="Descreva o objetivo e conteúdo do teste..."
                        defaultValue={selectedTest?.description || ""}
                        rows={3}
                      />
                    </div>

                    <div className="space-y-4">
                      <Label>Seções do Teste</Label>
                      <div className="grid grid-cols-2 gap-4">
                        {[
                          "DISC", "Big Five", "Temperamentos", "Traços Comportamentais",
                          "Fatores Emocionais", "Preferências Sociométricas", "Características Contextuais"
                        ].map((section) => (
                          <div key={section} className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              id={section}
                              defaultChecked={selectedTest?.sections.includes(section) || false}
                              className="rounded border-gray-300"
                            />
                            <Label htmlFor={section} className="text-sm">{section}</Label>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2 pt-4">
                      <Button className="flex-1">
                        {isCreating ? "Criar Teste" : "Salvar Alterações"}
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => {
                          setIsCreating(false);
                          setSelectedTest(null);
                        }}
                      >
                        Cancelar
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Testes Ativos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-primary">
                    {tests.filter(t => t.status === 'active').length}
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Total de Respostas</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-primary">
                    {tests.reduce((sum, test) => sum + test.responses, 0)}
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Taxa de Conclusão</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-primary">87%</div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}