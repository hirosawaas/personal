import React from 'react';
import { SettingValues } from '../utils/types';
import { Setting } from '../components/Setting'; // 先ほど示したSettingコンポーネントのファイル構成に合わせて調整してください

interface SettingPageProps {
  setting: SettingValues;
  onSave: (setting: SettingValues) => void;
}

export const SettingPage: React.FC<SettingPageProps> = ({ setting, onSave }) => {
  return (
    <Setting initialSetting={setting} onSave={onSave} />
  );
};
