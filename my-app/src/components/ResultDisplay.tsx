import React from 'react';

interface Props {
  result: number;
}

export const ResultDisplay: React.FC<Props> = ({ result }) => {
  return (
    <div>
      <h2>Result: {result.toFixed(2)}</h2>
    </div>
  );
};
