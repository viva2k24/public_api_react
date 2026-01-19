import React from "react";

function Card({
  title,
  description,
  speaker,
  color,
  footer,
}: {
  title: string;
  description: string;
  speaker: string;
  color: string;
  footer?: (title: string) =>React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: color,
        padding: "20px",
        borderRadius: "10px",
        width: "250px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
      }}
    >
      <h3>{title}</h3>
      <p>{description}</p>
      <p>
        <strong>Speaker:</strong> {speaker}
      </p>
      {footer && (
        <div style={{ marginTop: "10px", fontStyle: "italic" }}>
          {footer(title)}
        </div>
      )}
    </div>
  );
}

export default Card;
