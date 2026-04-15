import React from 'react';

interface Props {
  setting: { addValue: number; divisionValue: number };
  onChange: (setting: { addValue: number; divisionValue: number }) => void;
}

export const SettingForm: React.FC<Props> = ({ setting, onChange }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    onChange({
      ...setting,
      [name]: Number(value),
    });
  };

  return (
    <div>
      <label>
        Add Value:
        <input
          type="number"
          name="addValue"
          value={setting.addValue}
          onChange={handleChange}
        />
      </label>
      <br />
      <label>
        Division Value:
        <input
          type="number"
          name="divisionValue"
          value={setting.divisionValue}
          onChange={handleChange}
          min={1}
        />
      </label>
    </div>
  );
};
