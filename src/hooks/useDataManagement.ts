// src/hooks/useDataManagement.ts
import { useState } from 'react';
import { exportData, importData, clearAllData } from '../services/localStorage';

export const useDataManagement = () => {
  const [isExporting, setIsExporting] = useState(false);
  const [isImporting, setIsImporting] = useState(false);

  const handleExport = () => {
    setIsExporting(true);
    try {
      const data = exportData();
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `logicrm-backup-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      return true;
    } catch (error) {
      console.error('Export failed:', error);
      return false;
    } finally {
      setIsExporting(false);
    }
  };

  const handleImport = (file: File): Promise<boolean> => {
    setIsImporting(true);
    return new Promise((resolve) => {
      const reader = new FileReader();

      reader.onload = (e) => {
        try {
          const content = e.target?.result as string;
          const success = importData(content);
          setIsImporting(false);
          resolve(success);
        } catch (error) {
          console.error('Import failed:', error);
          setIsImporting(false);
          resolve(false);
        }
      };

      reader.onerror = () => {
        setIsImporting(false);
        resolve(false);
      };

      reader.readAsText(file);
    });
  };

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear all data? This action cannot be undone.')) {
      clearAllData();
      window.location.reload();
    }
  };

  return {
    exportData: handleExport,
    importData: handleImport,
    clearData: handleClear,
    isExporting,
    isImporting,
  };
};
