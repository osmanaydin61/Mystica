// src/shared/components/Button.jsx
import { baseButton } from '../styles/theme';
import { LoadingDots } from './LoadingDots';

export function Button({ children, variant = 'primary', loading, loadingText, onClick, disabled, style }) {
  return (
    <button
      style={{ ...baseButton(variant), ...style }}
      onClick={onClick}
      disabled={disabled || loading}
    >
      {loading ? (<>{loadingText}<LoadingDots /></>) : children}
    </button>
  );
}
