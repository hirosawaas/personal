import React, { useState } from 'react';
import { Box, TextField, Typography, Button } from '@mui/material';
import { SettingValues } from '../utils/types';

interface SettingProps {
  initialSetting?: SettingValues;
  onSave: (setting: SettingValues) => void;
}

export const Setting: React.FC<SettingProps> = ({ initialSetting, onSave }) => {
  const [setting, setSetting] = useState<SettingValues>(
    initialSetting ?? { addValue: 0, subtractValue: 0, divisionValue: 1 }
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSetting(prev => ({
      ...prev,
      [name]: Number(value),
    }));
  };

  const handleSubmit = () => {
    // ここで必要に応じてバリデーションを実施
    onSave(setting);
  };

  return (
    <Box sx={{ maxWidth: 400, mx: 'auto', mt: 4, p: 2, boxShadow: 3, borderRadius: 2 }}>
      <Typography variant="h5" component="h1" gutterBottom>
        設定画面
      </Typography>
      <TextField
        fullWidth
        label="足す値 (Add Value)"
        name="addValue"
        type="number"
        value={setting.addValue}
        onChange={handleChange}
        margin="normal"
      />
      <TextField
        fullWidth
        label="引く値 (Subtract Value)"
        name="subtractValue"
        type="number"
        value={setting.subtractValue}
        onChange={handleChange}
        margin="normal"
      />
      <TextField
        fullWidth
        label="割る値 (Division Value)"
        name="divisionValue"
        type="number"
        value={setting.divisionValue}
        onChange={handleChange}
        margin="normal"
      />
      <Button
        variant="contained"
        color="primary"
        fullWidth
        onClick={handleSubmit}
        sx={{ mt: 2 }}
      >
        保存
      </Button>
    </Box>
  );
};
