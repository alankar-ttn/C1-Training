const statusClass = (status) => status.toLowerCase().replace(/\s+/g, '-');

const formatDate = (value) =>
  new Date(value).toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

export default function TicketList({ tickets, isLoading, onSelectTicket }) {
  if (isLoading) {
    return <div className="panel panel--empty">Loading tickets...</div>;
  }

  if (tickets.length === 0) {
    return <div className="panel panel--empty">No tickets match your filters.</div>;
  }

  return (
    <div className="ticket-list panel">
      <div className="ticket-list__header">
        <span>Title</span>
        <span>Status</span>
        <span>Priority</span>
        <span>Assignee</span>
        <span>Updated</span>
      </div>

      {tickets.map((ticket) => (
        <button
          key={ticket.id}
          type="button"
          className="ticket-list__row"
          onClick={() => onSelectTicket(ticket.id)}
        >
          <span className="ticket-list__title">{ticket.title}</span>
          <span>
            <span className={`badge badge--${statusClass(ticket.status)}`}>{ticket.status}</span>
          </span>
          <span>
            <span className={`priority priority--${ticket.priority.toLowerCase()}`}>{ticket.priority}</span>
          </span>
          <span>{ticket.assignedTo?.name || 'Unassigned'}</span>
          <span className="ticket-list__date">{formatDate(ticket.updatedAt)}</span>
        </button>
      ))}
    </div>
  );
}
