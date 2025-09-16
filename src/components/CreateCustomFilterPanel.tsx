import React, { useState } from 'react';
import { X, Settings, ChevronDown } from 'lucide-react';
import { ConditionBuilderModal } from './ConditionBuilderModal';
import { TargetGroupsDropdown } from './TargetGroupsDropdown';

interface CreateCustomFilterPanelProps {
  filterType: 'people' | 'applicants' | 'templates';
  onClose: () => void;
  onSave: (filterData: any) => void;
}

export const CreateCustomFilterPanel: React.FC<CreateCustomFilterPanelProps> = ({
  filterType,
  onClose,
  onSave
}) => {
  const [formData, setFormData] = useState({
    name: '',
    conditions: '',
    targetGroups: [] as string[],
    enabled: true
  });
  const [showConditionBuilder, setShowConditionBuilder] = useState(false);
  const [showTargetGroups, setShowTargetGroups] = useState(false);

  const getTitle = () => {
    const typeLabels = {
      people: 'People',
      applicants: 'Applicants',
      templates: 'Templates'
    };
    return `Create Custom Filter for ${typeLabels[filterType]}`;
  };

  const handleSave = () => {
    if (!formData.name.trim()) {
      alert('Please enter a filter name');
      return;
    }
    
    onSave({
      ...formData,
      type: filterType,
      id: Date.now().toString(),
      createdDate: new Date().toISOString().split('T')[0],
      lastModified: new Date().toISOString().split('T')[0]
    });
  };

  const handleConditionsUpdate = (conditions: string) => {
    setFormData(prev => ({ ...prev, conditions }));
    setShowConditionBuilder(false);
  };

  const handleTargetGroupsUpdate = (groups: string[]) => {
    setFormData(prev => ({ ...prev, targetGroups: groups }));
    setShowTargetGroups(false);
  };

  return (
    <>
      <div className="fixed right-0 top-0 h-full w-96 bg-white shadow-xl border-l border-gray-200 z-30">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <Settings className="w-5 h-5 text-gray-600" />
            <h2 className="text-lg font-semibold text-gray-900">{getTitle()}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-4 h-4 text-gray-600" />
          </button>
        </div>

        {/* Form Content */}
        <div className="p-6 space-y-6">
          {/* Name Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Enter filter name"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Conditions Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Conditions
            </label>
            <div className="relative">
              <button
                onClick={() => setShowConditionBuilder(true)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-left hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <span className={formData.conditions ? 'text-gray-900' : 'text-gray-500'}>
                  {formData.conditions || 'Click to set conditions'}
                </span>
              </button>
            </div>
            {formData.conditions && (
              <div className="mt-2 p-3 bg-gray-50 rounded-lg">
                <div className="text-sm text-gray-700 font-mono">{formData.conditions}</div>
              </div>
            )}
          </div>

          {/* Target Groups Field */}
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Target Groups
            </label>
            <button
              onClick={() => setShowTargetGroups(!showTargetGroups)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-left hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent flex items-center justify-between"
            >
              <span className={formData.targetGroups.length > 0 ? 'text-gray-900' : 'text-gray-500'}>
                {formData.targetGroups.length > 0 
                  ? `${formData.targetGroups.length} group${formData.targetGroups.length !== 1 ? 's' : ''} selected`
                  : 'Select target groups'
                }
              </span>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </button>
            
            {formData.targetGroups.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-2">
                {formData.targetGroups.map((group, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                  >
                    {group}
                    <button
                      onClick={() => {
                        setFormData(prev => ({
                          ...prev,
                          targetGroups: prev.targetGroups.filter((_, i) => i !== index)
                        }));
                      }}
                      className="ml-1 hover:text-blue-600"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}

            {/* Target Groups Dropdown */}
            {showTargetGroups && (
              <TargetGroupsDropdown
                selectedGroups={formData.targetGroups}
                onUpdate={handleTargetGroupsUpdate}
                onClose={() => setShowTargetGroups(false)}
              />
            )}
          </div>

          {/* Enable Filter Toggle */}
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-700">Enable Filter</label>
              <p className="text-xs text-gray-500 mt-1">Filter will be active immediately</p>
            </div>
            <button
              onClick={() => setFormData(prev => ({ ...prev, enabled: !prev.enabled }))}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                formData.enabled ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  formData.enabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Actions */}
        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-200 bg-white">
          <div className="flex items-center justify-end space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Create
            </button>
          </div>
        </div>
      </div>

      {/* Condition Builder Modal */}
      {showConditionBuilder && (
        <ConditionBuilderModal
          currentConditions={formData.conditions}
          filterType={filterType}
          onSave={handleConditionsUpdate}
          onClose={() => setShowConditionBuilder(false)}
        />
      )}
    </>
  );
};