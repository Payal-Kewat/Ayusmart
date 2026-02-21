import './Toast.css'

export default function Toast({ id, message, type, onClose }) {
  return (
    <div className={`toast toast--${type}`} role="alert">
      <span className="toast__icon">{type === 'success' ? '✓' : '•'}</span>
      <span className="toast__message">{message}</span>
      <button type="button" className="toast__close" onClick={onClose} aria-label="Close">×</button>
    </div>
  )
}
