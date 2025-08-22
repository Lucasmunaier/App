
import React, { useState } from 'react';
import { useAppContext } from '../../contexts/AppContext';
import PassengerForm from '../PassengerForm';
import { Passenger } from '../../types';
import { PencilIcon, TrashIcon, UserPlusIcon, MapPinIcon } from '../icons';

const PassengersTab: React.FC = () => {
  const { passengers, deletePassenger } = useAppContext();
  const [showForm, setShowForm] = useState(false);
  const [editingPassenger, setEditingPassenger] = useState<Passenger | null>(null);

  const handleAddNew = () => {
    setEditingPassenger(null);
    setShowForm(true);
  };

  const handleEdit = (passenger: Passenger) => {
    setEditingPassenger(passenger);
    setShowForm(true);
  };

  const handleDelete = (passengerId: string) => {
    if (window.confirm("Tem certeza que deseja excluir este passageiro e todas as suas viagens associadas?")) {
      deletePassenger(passengerId);
    }
  };

  const handleFormDone = () => {
    setShowForm(false);
    setEditingPassenger(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-semibold text-gray-800">Gerenciar Passageiros</h2>
        {!showForm && (
           <button
            onClick={handleAddNew}
            className="flex items-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition duration-150 ease-in-out"
          >
            <UserPlusIcon className="w-5 h-5 mr-2" />
            Novo Passageiro
          </button>
        )}
      </div>

      {showForm && (
        <PassengerForm editingPassenger={editingPassenger} onDone={handleFormDone} />
      )}

      {!showForm && (
        <div className="bg-white shadow-xl rounded-lg overflow-hidden">
          {passengers.length === 0 ? (
            <p className="p-8 text-center text-gray-500 text-lg">Nenhum passageiro registrado ainda. Clique em "Novo Passageiro" para começar.</p>
          ) : (
            <ul className="divide-y divide-gray-200">
              {passengers.map((passenger) => (
                <li key={passenger.id} className="p-6 hover:bg-gray-50 transition duration-150 ease-in-out">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xl font-semibold text-blue-700">{passenger.name}</h4>
                      <p className="text-sm text-gray-600 flex items-center mt-1">
                        <MapPinIcon className="w-4 h-4 mr-2 text-gray-400" />
                        {passenger.address}
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        Valor por Viagem: <span className="font-medium text-green-600">R$ {passenger.valuePerTrip.toFixed(2)}</span>
                      </p>
                    </div>
                    <div className="flex space-x-3">
                      <button
                        onClick={() => handleEdit(passenger)}
                        className="p-2 text-yellow-500 hover:text-yellow-700 hover:bg-yellow-100 rounded-full transition duration-150"
                        title="Editar Passageiro"
                      >
                        <PencilIcon className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleDelete(passenger.id)}
                        className="p-2 text-red-500 hover:text-red-700 hover:bg-red-100 rounded-full transition duration-150"
                        title="Excluir Passageiro"
                      >
                        <TrashIcon className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

export default PassengersTab;
    