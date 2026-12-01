import { styleFor } from '../constants';

function CategoryBadge({ name }) {
  const s = styleFor(name);
  return (
    <span style={{
      background: s.bg,
      color: s.text,
      padding: '2px 10px',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: '500',
    }}>
      {name}
    </span>
  );
}

export default CategoryBadge;
