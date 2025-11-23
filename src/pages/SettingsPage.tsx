// src/pages/SettingsPage.tsx
import React, { useRef } from 'react';
import Card from '../components/core/Card';
import Button from '../components/core/Button';
import { useDataManagement } from '../hooks/useDataManagement';
import { Download, Upload, Trash2, Database } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const SettingsPage: React.FC = () => {
  const { exportData, importData, clearData, isExporting, isImporting } = useDataManagement();
  const { theme } = useTheme();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const success = await importData(file);
      if (success) {
        alert('Data imported successfully! The page will reload.');
        window.location.reload();
      } else {
        alert('Failed to import data. Please check the file format.');
      }
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Settings</h1>

      {/* Data Management */}
      <Card title="Data Management" icon={<Database size={20} />}>
        <div className="space-y-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Manage your LogiCRM data. Export your data for backup, import previously exported data,
            or clear all data to start fresh.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <Download size={24} className="text-green-600 dark:text-green-400 mr-2" />
                <h3 className="font-semibold text-gray-900 dark:text-white">Export Data</h3>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                Download all your data as a JSON file for backup or transfer.
              </p>
              <Button
                variant="primary"
                leftIcon={<Download size={16} />}
                onClick={exportData}
                isLoading={isExporting}
                fullWidth
              >
                Export All Data
              </Button>
            </div>

            <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <Upload size={24} className="text-blue-600 dark:text-blue-400 mr-2" />
                <h3 className="font-semibold text-gray-900 dark:text-white">Import Data</h3>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                Restore data from a previously exported JSON file.
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                onChange={handleFileChange}
                className="hidden"
              />
              <Button
                variant="primary"
                leftIcon={<Upload size={16} />}
                onClick={handleImportClick}
                isLoading={isImporting}
                fullWidth
              >
                Import Data
              </Button>
            </div>

            <div className="border border-red-200 dark:border-red-900 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <Trash2 size={24} className="text-red-600 dark:text-red-400 mr-2" />
                <h3 className="font-semibold text-gray-900 dark:text-white">Clear All Data</h3>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                Delete all data permanently. This action cannot be undone.
              </p>
              <Button
                variant="danger"
                leftIcon={<Trash2 size={16} />}
                onClick={clearData}
                fullWidth
              >
                Clear All Data
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Appearance */}
      <Card title="Appearance">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Theme
            </label>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Current theme: <strong>{theme === 'dark' ? 'Dark' : 'Light'}</strong>
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              Use the theme toggle button in the header to switch between light and dark modes.
            </p>
          </div>
        </div>
      </Card>

      {/* About */}
      <Card title="About LogiCRM">
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <strong>Version:</strong> 1.0.0
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              <strong>Description:</strong> A comprehensive logistics CRM dashboard for managing leads,
              customers, and shipments with local data persistence.
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              <strong>Features:</strong>
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 mt-1 space-y-1">
              <li>Lead management with full CRUD operations</li>
              <li>Shipment tracking and management</li>
              <li>Customer relationship management</li>
              <li>Real-time metrics and analytics</li>
              <li>Local data storage (no external database required)</li>
              <li>Data export/import for backup and restore</li>
              <li>Dark/Light theme support</li>
              <li>Responsive design for all devices</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default SettingsPage;
