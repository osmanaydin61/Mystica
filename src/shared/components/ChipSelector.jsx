// src/shared/components/ChipSelector.jsx
import { baseChip } from '../styles/theme';

export function ChipSelector({ items, selected, onSelect, multi = false }) {
  const handleClick = (id) => {
    if (multi) {
      onSelect(id); // parent handles toggle
    } else {
      onSelect(id);
    }
  };

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
      {items.map((item) => {
        const isActive = multi
          ? Array.isArray(selected) && selected.includes(item.id)
          : selected === item.id;

        return (
          <div key={item.id} style={baseChip(isActive)} onClick={() => handleClick(item.id)}>
            {item.icon && `${item.icon} `}{item.label}
          </div>
        );
      })}
    </div>
  );
}
