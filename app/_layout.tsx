import { Stack } from 'expo-router';
import React, { createContext, useState } from 'react';
import Toast from 'react-native-toast-message'; // Importa o Toast

//////////////////////////
// Definições de Tipos  //
//////////////////////////

// Tipo para representar um ganho
type Ganho = {
  valor: number;
  motivo: string;
};

// Tipo para representar um gasto comum
type Gasto = {
  id: number;
  descricao: string;
  valor: number;
  tabela: string;
  detalhe?: string;
  pago: boolean;  // ADICIONADO aqui para evitar erros
};

// Tipo para representar uma conta fixa mensal
type ContaFixa = {
  id: number;
  nome: string;
  valorTotal: number;
  valorPago: number;
  detalhe?: string;    // campo detalhe opcional
  pago: boolean;       // novo campo pago (sim/não)
};

// Tipo para representar um serviço (ex: um conserto feito)
type Servico = {
  id: number;
  descricao: string;
  recebido: number;
  gasto: number;
};

// Tipo do contexto da aplicação
export type AppContextType = {
  ganhos: Ganho[];
  setGanhos: React.Dispatch<React.SetStateAction<Ganho[]>>;

  gastos: Gasto[];
  setGastos: React.Dispatch<React.SetStateAction<Gasto[]>>;

  contasFixas: ContaFixa[];
  setContasFixas: React.Dispatch<React.SetStateAction<ContaFixa[]>>;

  servicos: Servico[];
  setServicos: React.Dispatch<React.SetStateAction<Servico[]>>;
};

// Criação do contexto global com valores iniciais vazios e funções vazias
export const AppContext = createContext<AppContextType>({
  ganhos: [],
  setGanhos: () => {},

  gastos: [],
  setGastos: () => {},

  contasFixas: [],
  setContasFixas: () => {},

  servicos: [],
  setServicos: () => {},
});

// Componente principal de layout, que envolve toda a aplicação e fornece o contexto
export default function Layout() {
  const [ganhos, setGanhos] = useState<Ganho[]>([]);
  const [gastos, setGastos] = useState<Gasto[]>([]);
  const [contasFixas, setContasFixas] = useState<ContaFixa[]>([]);
  const [servicos, setServicos] = useState<Servico[]>([]);

  return (
    <AppContext.Provider
      value={{
        ganhos,
        setGanhos,
        gastos,
        setGastos,
        contasFixas,
        setContasFixas,
        servicos,
        setServicos,
      }}
    >
      <Stack />
      <Toast /> {/* Toast colocado aqui para estar disponível em toda a aplicação */}
    </AppContext.Provider>
  );
}
