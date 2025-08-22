
import React, { useState, useMemo } from 'react';
import { useAppContext } from '../../contexts/AppContext';
import FuelLogForm from '../FuelLogForm';
import { FuelLog } from '../../types';
import { PencilIcon, TrashIcon, BeakerIcon } from '../icons';

const FuelLogTab: React.FC = () => {
  const { fuelLogs, deleteFuelLog } = useAppContext();
  const [showForm, setShowForm] = useState(false);
  const [editingFuelLog, setEditingFuelLog] = useState<FuelLog | null>(null);

  const handleAddNew = () => {
    setEditingFuelLog(null);
    setShowForm(true);
  };

  const handleEdit = (log: FuelLog) => {
    setEditingFuelLog(log);
    setShowForm(true);
  };

  const handleDelete = (logId: string) => {
    if (window.confirm("Tem certeza que deseja excluir este registro de abastecimento?")) {
      deleteFuelLog(logId);
    }
  };

  const handleFormDone = () => {
    setShowForm(false);
    setEditingFuelLog(null);
  };
  
  const sortedFuelLogs = useMemo(() => {
    return [...fuelLogs].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime() || b.odometer - a.odometer);
  }, [fuelLogs]);


  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-semibold text-gray-800">Controle de Abastecimentos</h2>
        {!showForm && (
          <button
            onClick={handleAddNew}
            className="flex items-center bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition duration-150 ease-in-out"
          >
            <BeakerIcon className="w-5 h-5 mr-2" />
            Novo Abastecimento
          </button>
        )}
      </div>

      {showForm && (
        <FuelLogForm editingFuelLog={editingFuelLog} onDone={handleFormDone} />
      )}

      {!showForm && (
        <div className="bg-white shadow-xl rounded-lg overflow-hidden">
          {fuelLogs.length === 0 ? (
            <p className="p-8 text-center text-gray-500 text-lg">Nenhum abastecimento registrado ainda.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Data</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Odômetro (km)</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Litros</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Custo (R$)</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Consumo (km/L)</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {sortedFuelLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-gray-50 transition duration-150">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{new Date(log.date + 'T00:00:00').toLocaleDateString()}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{log.odometer.toLocaleString('pt-BR')}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{log.liters.toFixed(2)}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 font-medium">R$ {log.cost.toFixed(2)}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        {log.kmPerLiter !== undefined ? (
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${log.kmPerLiter > 10 ? 'bg-green-100 text-green-800' : log.kmPerLiter > 7 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                            {log.kmPerLiter.toFixed(2)} km/L
                          </span>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium flex space-x-2">
                        <button
                          onClick={() => handleEdit(log)}
                           className="p-2 text-yellow-500 hover:text-yellow-700 hover:bg-yellow-100 rounded-full transition duration-150"
                           title="Editar Abastecimento"
                        >
                          <PencilIcon className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleDelete(log.id)}
                           className="p-2 text-red-500 hover:text-red-700 hover:bg-red-100 rounded-full transition duration-150"
                           title="Excluir Abastecimento"
                        >
                          <TrashIcon className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FuelLogTab;
    