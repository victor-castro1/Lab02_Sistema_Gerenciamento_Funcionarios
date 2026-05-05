import { Funcionario } from "./Funcionario";

export class Empresa {
  private funcionarios: Funcionario[] = [];

  adicionarFuncionario(funcionario: Funcionario): void {
    this.funcionarios.push(funcionario);
  }

  atualizarSalario(matricula: number, salario: number): void {
    const funcionario = this.consultarFuncionario(matricula);
    if (!funcionario) {
      console.log(`Erro: Funcionário com matrícula ${matricula} não encontrado.`);
      return;
    }
    funcionario.salario = salario;
    console.log(`Sucesso: Salário de ${funcionario.nome} atualizado para ${salario}.`);
  }

  consultarFuncionario(matricula: number): Funcionario | undefined {
    return this.funcionarios.find((f) => f.matricula === matricula);
  }
}