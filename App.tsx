
import React, { useState, useMemo, useEffect } from 'react';
import { Transaction, TransactionType } from './types';
import DashboardCard from './components/DashboardCard';
import CashFlowTable from './components/CashFlowTable';

const INITIAL_ROWS = 20;

const createEmptyRows = (count: number): Transaction[] => {
  return Array.from({ length: count }, () => ({
    id: Math.random().toString(36).substr(2, 9),
    day: '',
    description: '',
    source: '',
    amount: 0,
  }));
};

const App: React.FC = () => {
  const [incomes, setIncomes] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('cashflow_incomes');
    return saved ? JSON.parse(saved) : createEmptyRows(INITIAL_ROWS);
  });

  const [expenses, setExpenses] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('cashflow_expenses');
    return saved ? JSON.parse(saved) : createEmptyRows(INITIAL_ROWS);
  });

  // Persistence
  useEffect(() => {
    localStorage.setItem('cashflow_incomes', JSON.stringify(incomes));
  }, [incomes]);

  useEffect(() => {
    localStorage.setItem('cashflow_expenses', JSON.stringify(expenses));
  }, [expenses]);

  const summary = useMemo(() => {
    const totalIncome = incomes.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
    const totalExpense = expenses.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
    const balance = totalIncome - totalExpense;
    const percentage = totalIncome > 0 ? (balance / totalIncome) * 100 : 0;

    return { totalIncome, totalExpense, balance, percentage };
  }, [incomes, expenses]);

  const isPositive = summary.balance >= 0;

  const handleUpdateTransaction = (
    type: TransactionType,
    id: string,
    field: keyof Transaction,
    value: any
  ) => {
    const updater = type === TransactionType.INCOME ? setIncomes : setExpenses;
    updater((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const addRow = (type: TransactionType) => {
    const updater = type === TransactionType.INCOME ? setIncomes : setExpenses;
    updater((prev) => [
      ...prev,
      {
        id: Math.random().toString(36).substr(2, 9),
        day: '',
        description: '',
        source: '',
        amount: 0,
      },
    ]);
  };

  const clearData = () => {
    if (confirm('Tem certeza que deseja limpar todos os dados?')) {
      setIncomes(createEmptyRows(INITIAL_ROWS));
      setExpenses(createEmptyRows(INITIAL_ROWS));
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ease-in-out ${isPositive ? 'bg-blue-900' : 'bg-red-950'}`}>
      <div className="max-w-7xl mx-auto px-4 py-8">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-center mb-8 bg-blue-900 text-white p-4 rounded-t-lg shadow-xl">
          <div className="text-xl font-bold border-b-2 border-white mb-4 md:mb-0">
            GUIA DO INTERCAMBISTA
          </div>
          <h1 className="text-3xl font-black uppercase tracking-widest text-center">
            Fluxo de Caixa Mensal
          </h1>
          <button 
            onClick={clearData}
            className="mt-4 md:mt-0 bg-white/10 hover:bg-white/20 text-white text-xs px-3 py-1 rounded transition"
          >
            Limpar Dados
          </button>
        </header>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <DashboardCard
            label="ENTROU"
            value={summary.totalIncome}
            variant="income"
          />
          <DashboardCard
            label="SAIU"
            value={summary.totalExpense}
            variant="expense"
          />
          <DashboardCard
            label="SALDO"
            value={summary.balance}
            variant="balance"
            isPositive={isPositive}
          />
          <DashboardCard
            label="SITUAÇÃO"
            value={summary.percentage}
            variant="status"
            isPositive={isPositive}
          />
        </div>

        {/* Main Spreadsheet Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Income Table */}
          <div className="bg-white/5 p-4 rounded-lg shadow-inner">
            <h2 className="text-center font-bold text-green-400 mb-4 tracking-wider uppercase text-lg border-b border-green-400 pb-2">
              ENTRADA
            </h2>
            <CashFlowTable
              type={TransactionType.INCOME}
              data={incomes}
              onUpdate={handleUpdateTransaction}
              onAddRow={() => addRow(TransactionType.INCOME)}
            />
          </div>

          {/* Expense Table */}
          <div className="bg-white/5 p-4 rounded-lg shadow-inner">
            <h2 className="text-center font-bold text-red-500 mb-4 tracking-wider uppercase text-lg border-b border-red-500 pb-2">
              SAÍDA
            </h2>
            <CashFlowTable
              type={TransactionType.EXPENSE}
              data={expenses}
              onUpdate={handleUpdateTransaction}
              onAddRow={() => addRow(TransactionType.EXPENSE)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
