import { PRIORITIES } from '../constants';

export default function CreateTicketModal({ users, onClose, onSubmit, isSubmitting }) {
  const defaultCreator = users.find((user) => user.role === 'Customer') || users[0];

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    onSubmit({
      title: formData.get('title'),
      description: formData.get('description'),
      priority: formData.get('priority'),
      createdBy: formData.get('createdBy'),
      assignedTo: formData.get('assignedTo') || null,
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(event) => event.stopPropagation()}>
        <header className="modal__header">
          <h2>Create Ticket</h2>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close">
            ×
          </button>
        </header>

        <form className="modal__form" onSubmit={handleSubmit}>
          <label>
            Title
            <input name="title" type="text" required placeholder="Brief summary of the issue" />
          </label>

          <label>
            Description
            <textarea name="description" required rows={4} placeholder="Describe the issue in detail" />
          </label>

          <div className="form-row">
            <label>
              Priority
              <select name="priority" defaultValue="Medium">
                {PRIORITIES.map((priority) => (
                  <option key={priority} value={priority}>
                    {priority}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Created By
              <select name="createdBy" defaultValue={defaultCreator?.id || ''} required>
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.name} ({user.role})
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label>
            Assignee (optional)
            <select name="assignedTo" defaultValue="">
              <option value="">Unassigned</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name} ({user.role})
                </option>
              ))}
            </select>
          </label>

          <div className="modal__actions">
            <button type="button" className="button button--secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="button button--primary" disabled={isSubmitting}>
              {isSubmitting ? 'Creating...' : 'Create Ticket'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
