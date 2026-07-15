export default function ErrorNotification({ message, onDismiss }) {
  if (!message) {
    return null;
  }

  return (
    <div className="error-notification" role="alert">
      <div className="error-notification__content">
        <strong>Action failed</strong>
        <p>{message}</p>
      </div>
      <button type="button" className="error-notification__close" onClick={onDismiss} aria-label="Dismiss error">
        ×
      </button>
    </div>
  );
}
