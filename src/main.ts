import { Funcionario } from "./Funcionario";
import { Empresa } from "./Empresa";

const empresa = new Empresa();

// Cadastrando funcionários
empresa.adicionarFuncionario(new Funcionario(101, "Ana Silva", "Analista", 5000));
empresa.adicionarFuncionario(new Funcionario(102, "Carlos Lima", "Gerente", 9000));
empresa.adicionarFuncionario(new Funcionario(103, "Bia Souza", "Designer", 4500));

empresa.atualizarSalario(101, 5500);

const busca = empresa.consultarFuncionario(101);
console.log("Resultado da consulta:", busca);