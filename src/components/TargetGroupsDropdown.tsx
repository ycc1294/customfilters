import React, { useState } from 'react';
import { Search, Check } from 'lucide-react';

interface TargetGroupsDropdownProps {
  selectedGroups: string[];
  onUpdate: (groups: string[]) => void;
  onClose: () => void;
}

export const TargetGroupsDropdown: React.FC<TargetGroupsDropdownProps> = ({
  selectedGroups,
  onUpdate,
  onClose
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  // Sample target groups
  const allGroups = [
    'All Employees',
    'Engineering Team',
    'Product Team',
    'Design Team',
    'Marketing Team',
    'Sales Team',
    'HR Team',
    'Finance Team',
    'Operations Team',
    'Executive Team',
    'Managers',
    'Senior Staff',
    'Remote Team',
    'Office Team',
    'Contractors',
    'Interns',
    'New Hires',
    'Hiring Managers',
    'Recruiters',
    'Department Heads'
  ];

  const filteredGroups = allGroups.filter(group =>
    group.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleGroupToggle = (group: string) => {
    const updatedGroups = selectedGroups.includes(group)
      ? selectedGroups.filter(g => g !== group)
      : [...selectedGroups, group];
    
    onUpdate(updatedGroups);
  };

  const handleSelectAll = () => {
    if (selectedGroups.length === filteredGroups.length) {
      onUpdate([]);
    } else {
      onUpdate(filteredGroups);
    }
  };

  return (
    <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-40">
      {/* Search */}
      <div className="p-3 border-b border-gray-200">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search groups..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Select All */}
      <div className="p-3 border-b border-gray-200">
        <button
          onClick={handleSelectAll}
          className="flex items-center space-x-2 text-sm text-blue-600 hover:text-blue-700 transition-colors"
        >
          <div className={`w-4 h-4 border rounded flex items-center justify-center ${
            selectedGroups.length === filteredGroups.length && filteredGroups.length > 0
              ? 'bg-blue-600 border-blue-600'
              : 'border-gray-300'
          }`}>
            {selectedGroups.length === filteredGroups.length && filteredGroups.length > 0 && (
              <Check className="w-3 h-3 text-white" />
            )}
          </div>
          <span>
            {selectedGroups.length === filteredGroups.length && filteredGroups.length > 0
              ? 'Deselect All'
              : 'Select All'
            }
          </span>
        </button>
      </div>

      {/* Groups List */}
      <div className="max-h-64 overflow-y-auto">
        {filteredGroups.length === 0 ? (
          <div className="p-4 text-center text-gray-500 text-sm">
            No groups found
          </div>
        ) : (
          <div className="p-2">
            {filteredGroups.map((group) => (
              <button
                key={group}
                onClick={() => handleGroupToggle(group)}
                className="w-full flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg transition-colors"
              >
                <div className={`w-4 h-4 border rounded flex items-center justify-center ${
                  selectedGroups.includes(group)
                    ? 'bg-blue-600 border-blue-600'
                    : 'border-gray-300'
                }`}>
                  {selectedGroups.includes(group) && (
                    <Check className="w-3 h-3 text-white" />
                  )}
                </div>
                <span className="text-sm text-gray-900 text-left">{group}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="p-3 border-t border-gray-200 flex items-center justify-between">
        <span className="text-xs text-gray-500">
          {selectedGroups.length} selected
        </span>
        <div className="flex items-center space-x-2">
          <button
            onClick={onClose}
            className="px-3 py-1 text-xs text-gray-600 hover:text-gray-900 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onClose}
            className="px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700 transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};