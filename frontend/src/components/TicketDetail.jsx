import { useEffect, useState } from 'react';
import { api } from '../api';
import { PRIORITIES, STATUSES } from '../constants';
import { isStatusDisabled } from '../utils/stateMachine';

const formatDate = (value) =>
  new Date(value).toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

export default function TicketDetail({ ticketId, users, onBack, onError }) {
  const [ticket, setTicket] = useState(null);
  const [form, setForm] = useState(null);
  const [commentMessage, setCommentMessage] = useState('');
  const [commentAuthor, setCommentAuthor] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isCommenting, setIsCommenting] = useState(false);

  const loadTicket = async () => {
    setIsLoading(true);
    try {
      const data = await api.getTicket(ticketId);
      setTicket(data);
      setForm({
        title: data.title,
        description: data.description,
        priority: data.priority,
        status: data.status,
        assignedTo: data.assignedTo?.id || '',
      });
    } catch (error) {
      onError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadTicket();
  }, [ticketId]);

  useEffect(() => {
    if (!commentAuthor && users.length > 0) {
      const defaultUser = users.find((user) => user.role === 'Agent') || users[0];
      setCommentAuthor(defaultUser.id);
    }
  }, [users, commentAuthor]);

  const handleFieldChange = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSave = async (event) => {
    event.preventDefault();
    setIsSaving(true);
    try {
      const payload = {
        title: form.title,
        description: form.description,
        priority: form.priority,
        status: form.status,
        assignedTo: form.assignedTo || null,
      };
      const updated = await api.updateTicket(ticketId, payload);
      setTicket((current) => ({ ...current, ...updated, comments: current.comments }));
      setForm({
        title: updated.title,
        description: updated.description,
        priority: updated.priority,
        status: updated.status,
        assignedTo: updated.assignedTo?.id || '',
      });
    } catch (error) {
      onError(error.message);
      await loadTicket();
    } finally {
      setIsSaving(false);
    }
  };

  const handleAddComment = async (event) => {
    event.preventDefault();
    if (!commentMessage.trim()) {
      return;
    }

    setIsCommenting(true);
    try {
      const comment = await api.addComment(ticketId, {
        message: commentMessage.trim(),
        createdBy: commentAuthor,
      });
      setTicket((current) => ({
        ...current,
        comments: [...(current.comments || []), comment],
      }));
      setCommentMessage('');
    } catch (error) {
      onError(error.message);
    } finally {
      setIsCommenting(false);
    }
  };

  if (isLoading || !form) {
    return <div className="panel panel--empty">Loading ticket details...</div>;
  }

  return (
    <section className="ticket-detail">
      <button type="button" className="back-link" onClick={onBack}>
        ← Back to tickets
      </button>

      <header className="ticket-detail__header">
        <h1>{ticket.title}</h1>
        <p>Created by {ticket.createdBy?.name || 'Unknown'} · Updated {formatDate(ticket.updatedAt)}</p>
      </header>

      <form className="ticket-detail__form panel" onSubmit={handleSave}>
        <h2>Ticket Details</h2>

        <label>
          Title
          <input
            type="text"
            value={form.title}
            onChange={(event) => handleFieldChange('title', event.target.value)}
            required
          />
        </label>

        <label>
          Description
          <textarea
            rows={5}
            value={form.description}
            onChange={(event) => handleFieldChange('description', event.target.value)}
            required
          />
        </label>

        <div className="form-row">
          <label>
            Priority
            <select value={form.priority} onChange={(event) => handleFieldChange('priority', event.target.value)}>
              {PRIORITIES.map((priority) => (
                <option key={priority} value={priority}>
                  {priority}
                </option>
              ))}
            </select>
          </label>

          <label>
            Status
            <select value={form.status} onChange={(event) => handleFieldChange('status', event.target.value)}>
              {STATUSES.map((status) => (
                <option key={status} value={status} disabled={isStatusDisabled(ticket.status, status)}>
                  {status}
                  {isStatusDisabled(ticket.status, status) ? ' (invalid transition)' : ''}
                </option>
              ))}
            </select>
          </label>

          <label>
            Assignee
            <select
              value={form.assignedTo}
              onChange={(event) => handleFieldChange('assignedTo', event.target.value)}
            >
              <option value="">Unassigned</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <p className="field-hint">
          Status options that violate transition rules are disabled. Backend validation still applies if constraints are bypassed.
        </p>

        <div className="form-actions">
          <button type="submit" className="button button--primary" disabled={isSaving}>
            {isSaving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>

      <section className="comments panel">
        <h2>Comments</h2>

        {ticket.comments?.length ? (
          <ol className="comments__timeline">
            {ticket.comments.map((comment) => (
              <li key={comment.id} className="comments__item">
                <div className="comments__meta">
                  <strong>{comment.createdBy?.name || 'Unknown'}</strong>
                  <time dateTime={comment.createdAt}>{formatDate(comment.createdAt)}</time>
                </div>
                <p>{comment.message}</p>
              </li>
            ))}
          </ol>
        ) : (
          <p className="panel--empty">No comments yet.</p>
        )}

        <form className="comments__form" onSubmit={handleAddComment}>
          <label>
            Add a comment
            <textarea
              rows={3}
              value={commentMessage}
              onChange={(event) => setCommentMessage(event.target.value)}
              placeholder="Write an update or note..."
            />
          </label>

          <div className="form-row">
            <label>
              Comment as
              <select value={commentAuthor} onChange={(event) => setCommentAuthor(event.target.value)}>
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.name} ({user.role})
                  </option>
                ))}
              </select>
            </label>
          </div>

          <button type="submit" className="button button--primary" disabled={isCommenting || !commentMessage.trim()}>
            {isCommenting ? 'Posting...' : 'Post Comment'}
          </button>
        </form>
      </section>
    </section>
  );
}
