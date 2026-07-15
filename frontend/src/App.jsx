import { useEffect, useState } from 'react';
import { api } from './api';
import Dashboard from './components/Dashboard';
import ErrorNotification from './components/ErrorNotification';
import TicketDetail from './components/TicketDetail';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [selectedTicketId, setSelectedTicketId] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [isBootstrapping, setIsBootstrapping] = useState(true);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const data = await api.getUsers();
        setUsers(data);
      } catch (error) {
        setErrorMessage(error.message);
      } finally {
        setIsBootstrapping(false);
      }
    };

    loadUsers();
  }, []);

  const handleError = (message) => {
    setErrorMessage(message);
  };

  const dismissError = () => {
    setErrorMessage('');
  };

  if (isBootstrapping) {
    return <div className="app app--loading">Loading application...</div>;
  }

  return (
    <div className="app">
      <ErrorNotification message={errorMessage} onDismiss={dismissError} />

      {selectedTicketId ? (
        <TicketDetail
          ticketId={selectedTicketId}
          users={users}
          onBack={() => setSelectedTicketId(null)}
          onError={handleError}
        />
      ) : (
        <Dashboard users={users} onSelectTicket={setSelectedTicketId} onError={handleError} />
      )}
    </div>
  );
}

export default App;
