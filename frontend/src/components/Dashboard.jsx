import { useEffect, useState } from 'react';
import { api } from '../api';
import { STATUS_FILTER_OPTIONS } from '../constants';
import CreateTicketModal from './CreateTicketModal';
import TicketList from './TicketList';

export default function Dashboard({ users, onSelectTicket, onError }) {
  const [tickets, setTickets] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [keyword, setKeyword] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadTickets = async () => {
    setIsLoading(true);
    try {
      const params = {};
      if (keyword.trim()) params.keyword = keyword.trim();
      if (statusFilter !== 'All') params.status = statusFilter;
      const data = await api.getTickets(params);
      setTickets(data);
    } catch (error) {
      onError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const timeout = setTimeout(loadTickets, 250);
    return () => clearTimeout(timeout);
  }, [keyword, statusFilter]);

  const handleCreateTicket = async (payload) => {
    setIsSubmitting(true);
    try {
      const ticket = await api.createTicket(payload);
      setShowCreateModal(false);
      await loadTickets();
      onSelectTicket(ticket.id);
    } catch (error) {
      onError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="dashboard">
      <header className="dashboard__header">
        <div>
          <h1>Support Tickets</h1>
          <p>Manage and track customer support requests</p>
        </div>
        <button type="button" className="button button--primary" onClick={() => setShowCreateModal(true)}>
          + Create Ticket
        </button>
      </header>

      <div className="dashboard__toolbar">
        <label className="search-field">
          <span className="sr-only">Search tickets</span>
          <input
            type="search"
            placeholder="Search by keyword..."
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
          />
        </label>

        <label className="filter-field">
          <span>Status</span>
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
            {STATUS_FILTER_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>
      </div>

      <TicketList tickets={tickets} isLoading={isLoading} onSelectTicket={onSelectTicket} />

      {showCreateModal && (
        <CreateTicketModal
          users={users}
          onClose={() => setShowCreateModal(false)}
          onSubmit={handleCreateTicket}
          isSubmitting={isSubmitting}
        />
      )}
    </section>
  );
}
