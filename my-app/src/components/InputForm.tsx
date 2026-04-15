import React from 'react';

interface Props {
  input: { scoreA: number; scoreB: number };
  onChange: (input: { scoreA: number; scoreB: number }) => void;
}

export const InputForm: React.FC<Props> = ({ input, onChange }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    onChange({
      ...input,
      [name]: Number(value),
    });
  };

  return (
    <div>
      <label>
        Score A:
        <input
          type="number"
          name="scoreA"
          value={input.scoreA}
          onChange={handleChange}
          min={0}
        />
      </label>
      <br />
      <label>
        Score B:
        <input
          type="number"
          name="scoreB"
          value={input.scoreB}
          onChange={handleChange}
          min={0}
        />
      </label>
    </div>
  );
};
