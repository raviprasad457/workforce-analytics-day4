type Props = {
  title: string;
  value: string | number;
  change?: string; // FIX 1: Allow the 'change' prop passed from App.tsx
};

const AnalyticsCard = ({ title, value, change }: Props) => {
  return (
    <div
      style={{
        background: "#ffffff",
        borderRadius: "16px",
        padding: "20px",
        boxShadow: "0 3px 12px rgba(0,0,0,0.1)",
        borderTop: `6px solid #4f46e5`, // Clean, theme-friendly border accent color
        minWidth: "220px",
      }}
    >
      <h4
        style={{
          margin: 0,
          color: "#6b7280",
        }}
      >
        {title}
      </h4>

      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginTop: "12px" }}>
        <h2
          style={{
            margin: 0,
            color: "#111827",
            fontSize: "30px",
          }}
        >
          {value}
        </h2>
        
        {/* FIX 2: Render the 'change' metric so it visually displays on the cards */}
        {change && (
          <span
            style={{
              fontSize: "14px",
              fontWeight: "bold",
              color: change.startsWith("+") ? "#10b981" : "#6b7280", // Green for positive increases
            }}
          >
            {change}
          </span>
        )}
      </div>
    </div>
  );
};

export default AnalyticsCard;