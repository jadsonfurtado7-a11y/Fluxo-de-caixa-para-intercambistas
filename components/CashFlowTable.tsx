
import React from 'react';
import { Transaction, TransactionType } from '../types';

interface CashFlowTableProps {
  type: TransactionType;
  data: Transaction[];
  onUpdate: (type: TransactionType, id: string, field: keyof Transaction, value: any) => void;
  onAddRow: () => void;
}

const CashFlowTable: React.FC<CashFlowTableProps> = ({
  type,
  data,
  onUpdate,
  onAddRow,
}) => {
  const isIncome = type === TransactionType.INCOME;

  return (
    <div className="overflow-hidden rounded-md border border-gray-700">
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse bg-white">
          <thead className="bg-gray-800 text-white font-bold uppercase text-xs">
            <tr>
              <th className="px-2 py-3 border border-gray-700 w-12">DIA</th>
              <th className="px-3 py-3 border border-gray-700 min-w-[120px]">DESCRIÇÃO</th>
              {isIncome && <th className="px-3 py-3 border border-gray-700 min-w-[100px]">FONTE</th>}
              <th className="px-3 py-3 border border-gray-700 w-32">{isIncome ? 'ENTROU' : 'SAIU'}</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, idx) => (
              <tr 
                key={row.id} 
                className={`${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-blue-50 transition-colors`}
              >
                <td className="border border-gray-200 p-0">
                  <input
                    type="text"
                    className="w-full h-full px-2 py-2 bg-transparent text-center text-black outline-none focus:bg-white focus:ring-1 focus:ring-blue-400"
                    value={row.day}
                    onChange={(e) => onUpdate(type, row.id, 'day', e.target.value)}
                  />
                </td>
                <td className="border border-gray-200 p-0">
                  <input
                    type="text"
                    className="w-full h-full px-3 py-2 bg-transparent text-black outline-none focus:bg-white focus:ring-1 focus:ring-blue-400"
                    value={row.description}
                    onChange={(e) => onUpdate(type, row.id, 'description', e.target.value)}
                  />
                </td>
                {isIncome && (
                  <td className="border border-gray-200 p-0">
                    <input
                      type="text"
                      className="w-full h-full px-3 py-2 bg-transparent text-black outline-none focus:bg-white focus:ring-1 focus:ring-blue-400"
                      value={row.source || ''}
                      onChange={(e) => onUpdate(type, row.id, 'source', e.target.value)}
                    />
                  </td>
                )}
                <td className="border border-gray-200 p-0">
                  <div className="relative flex items-center">
                    <span className="absolute left-2 text-gray-400 text-xs">R$</span>
                    <input
                      type="number"
                      step="0.01"
                      className={`w-full h-full pl-8 pr-2 py-2 bg-transparent text-right outline-none focus:bg-white focus:ring-1 focus:ring-blue-400 ${
                        row.amount > 0 ? (isIncome ? 'text-green-600 font-semibold' : 'text-red-600 font-semibold') : 'text-gray-400'
                      }`}
                      value={row.amount || ''}
                      placeholder="0,00"
                      onChange={(e) => onUpdate(type, row.id, 'amount', parseFloat(e.target.value) || 0)}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button
        onClick={onAddRow}
        className="w-full py-2 bg-gray-100 hover:bg-gray-200 text-gray-600 text-xs font-bold uppercase transition"
      >
        + Adicionar Linha
      </button>
    </div>
  );
};

export default CashFlowTable;
