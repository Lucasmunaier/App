import React, { useState } from 'react';
import { AppProvider } from './contexts/AppContext';
import PassengersTab from './components/tabs/PassengersTab';
import TripsTab from './components/tabs/TripsTab';
import FuelLogTab from './components/tabs/FuelLogTab';
import BillingTab from './components/tabs/BillingTab';
import ReportsTab from './components/tabs/ReportsTab';
import { Tab } from './types';
import { APP_TITLE, TAB_NAMES } from './constants';
import { 
  UserPlusIcon, 
  CalendarDaysIcon, 
  BeakerIcon, 
  CreditCardIcon, 
  ChartBarIcon,
  ChevronDoubleLeftIcon,
  ChevronDoubleRightIcon
} from './components/icons';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.PASSENGERS);
  const [isSidebarMinimized, setIsSidebarMinimized] = useState(false);

  const renderTabContent = () => {
    switch (activeTab) {
      case Tab.PASSENGERS:
        return <PassengersTab />;
      case Tab.TRIPS:
        return <TripsTab />;
      case Tab.FUEL_LOGS:
        return <FuelLogTab />;
      case Tab.BILLING:
        return <BillingTab />;
      case Tab.REPORTS:
        return <ReportsTab />;
      default:
        return null;
    }
  };

  const TabButton: React.FC<{ 
    tab: Tab; 
    icon: React.ReactNode; 
    label: string;
  }> = ({ tab, icon, label }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`w-full flex items-center py-2.5 text-sm font-medium rounded-md transition-all duration-150 ease-in-out
                  ${isSidebarMinimized ? 'justify-center px-2' : 'justify-start space-x-3 px-3'}
                  ${activeTab === tab 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'text-slate-300 hover:bg-slate-700 hover:text-slate-100'}`}
      aria-label={isSidebarMinimized ? label : undefined}
      title={isSidebarMinimized ? label : undefined}
      aria-current={activeTab === tab ? 'page' : undefined}
    >
      {icon}
      {!isSidebarMinimized && <span className="truncate">{label}</span>}
    </button>
  );

  return (
    <AppProvider>
      <div className="flex flex-col min-h-screen bg-gradient-to-br from-slate-100 to-sky-100 text-gray-800">
        <header className="bg-white shadow-lg sticky top-0 z-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <h1 className="text-3xl font-bold text-blue-700 tracking-tight">{APP_TITLE}</h1>
          </div>
        </header>

        <div className="flex flex-1 overflow-hidden"> {/* Container for sidebar and main content */}
          <nav 
            className={`flex-shrink-0 bg-slate-800 text-white overflow-y-auto flex flex-col transition-all duration-300 ease-in-out
                        ${isSidebarMinimized ? 'w-20 p-3' : 'w-60 p-5'}`} 
            aria-label="Main navigation"
          >
            <div className={`flex-grow space-y-2 ${isSidebarMinimized ? 'space-y-3' : 'space-y-2'}`}>
              <TabButton tab={Tab.PASSENGERS} icon={<UserPlusIcon className="w-5 h-5 flex-shrink-0" />} label={TAB_NAMES[Tab.PASSENGERS]} />
              <TabButton tab={Tab.TRIPS} icon={<CalendarDaysIcon className="w-5 h-5 flex-shrink-0" />} label={TAB_NAMES[Tab.TRIPS]} />
              <TabButton tab={Tab.FUEL_LOGS} icon={<BeakerIcon className="w-5 h-5 flex-shrink-0" />} label={TAB_NAMES[Tab.FUEL_LOGS]} />
              <TabButton tab={Tab.BILLING} icon={<CreditCardIcon className="w-5 h-5 flex-shrink-0" />} label={TAB_NAMES[Tab.BILLING]} />
              <TabButton tab={Tab.REPORTS} icon={<ChartBarIcon className="w-5 h-5 flex-shrink-0" />} label={TAB_NAMES[Tab.REPORTS]} />
            </div>
            <button
              onClick={() => setIsSidebarMinimized(!isSidebarMinimized)}
              className={`mt-auto w-full flex items-center py-2.5 text-sm font-medium rounded-md text-slate-300 hover:bg-slate-700 hover:text-slate-100 transition-colors duration-150
                          ${isSidebarMinimized ? 'justify-center px-2' : 'justify-start space-x-3 px-3'}`}
              title={isSidebarMinimized ? "Expandir Menu" : "Minimizar Menu"}
            >
              {isSidebarMinimized ? <ChevronDoubleRightIcon className="w-5 h-5 flex-shrink-0" /> : <ChevronDoubleLeftIcon className="w-5 h-5 flex-shrink-0" />}
              {!isSidebarMinimized && <span className="truncate">Minimizar</span>}
            </button>
          </nav>

          <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
            <div className="bg-gray-50 p-6 rounded-xl shadow-2xl min-h-full">
              {renderTabContent()}
            </div>
          </main>
        </div>
        
        <footer className="py-6 text-center text-sm text-gray-500 border-t border-gray-200 bg-white">
          <p>&copy; {new Date().getFullYear()} {APP_TITLE}. Todos os direitos reservados.</p>
        </footer>
      </div>
    </AppProvider>
  );
};

export default App;
