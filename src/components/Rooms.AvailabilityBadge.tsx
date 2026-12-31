import React from 'react';
import "./Rooms.AvailabilityBadge.css";

type AvailabilityBadgeProps = {
    status: string //"available" | "occupied" | "pending"
}

export const AvailabilityBadge: React.FC<AvailabilityBadgeProps> = ({ status }) => {
  const labels: {[key: string]: string} = {
    available: "Available",
    occupied: "Currently Occupied",
    pending: "Availability on Request",
  };

  return (
    <span className={`availability ${status}`}>
      {labels[status]}
    </span>
  );
}