"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Printer, CalendarCheck } from "lucide-react";

const initialTasks = [
  { id: "task1", label: "Realizar os exercícios do dia", done: false },
  { id: "task2", label: "Seguir o plano alimentar", done: false },
  { id: "task3", label: "Aplicar o creme e fazer a massagem", done: true },
  { id: "task4", label: "Beber 2 litros de água", done: false },
  { id: "task5", label: "Tirar foto de acompanhamento (semanal)", done: false },
];

export function ChecklistSection() {
  const [tasks, setTasks] = useState(initialTasks);

  const handlePrint = () => {
    window.print();
  };

  const toggleTask = (taskId: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, done: !task.done } : task
      )
    );
  };
  
  const completedTasks = tasks.filter(task => task.done).length;
  const totalTasks = tasks.length;
  const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;


  return (
    <section id="checklist" className="w-full py-12 md:py-24 lg:py-32">
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #printable-checklist, #printable-checklist * {
            visibility: visible;
          }
          #printable-checklist {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
        }
      `}</style>
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            Seu Checklist de Progresso
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
            Acompanhe suas tarefas diárias para garantir os melhores resultados. Marque o que já foi feito e veja seu progresso!
          </p>
        </div>
        <Card id="printable-checklist" className="mx-auto mt-12 max-w-2xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <CalendarCheck className="h-6 w-6 text-primary" />
                Checklist do Dia
            </CardTitle>
            <CardDescription>
                Progresso: {completedTasks} de {totalTasks} tarefas concluídas.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="w-full bg-muted rounded-full h-2.5">
                <div className="bg-primary h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
            </div>
            <ul className="space-y-3">
              {tasks.map((task) => (
                <li key={task.id} className="flex items-center space-x-3 rounded-md border p-4 transition-colors hover:bg-muted/50 data-[checked=true]:bg-secondary" data-checked={task.done}>
                  <Checkbox
                    id={task.id}
                    checked={task.done}
                    onCheckedChange={() => toggleTask(task.id)}
                  />
                  <Label
                    htmlFor={task.id}
                    className={`flex-1 cursor-pointer text-sm font-medium ${
                      task.done ? "text-muted-foreground line-through" : ""
                    }`}
                  >
                    {task.label}
                  </Label>
                </li>
              ))}
            </ul>
          </CardContent>
          <CardFooter>
            <Button onClick={handlePrint} className="w-full sm:w-auto ml-auto">
              <Printer className="mr-2 h-4 w-4" />
              Imprimir Checklist
            </Button>
          </CardFooter>
        </Card>
      </div>
    </section>
  );
}
