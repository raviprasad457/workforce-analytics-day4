import React from "react";

type Props = {
  title: string;
  children: React.ReactNode;
};

const ChartContainer = ({ title, children }: Props) => {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "16px",
        padding: "20px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        marginBottom: "20px",
      }}
    >
      <h3
        style={{
          marginBottom: "20px",
          color: "#1f2937",
          fontWeight: 600,
        }}
      >
        {title}
      </h3>

      {children}
    </div>
  );
};

export default ChartContainer;