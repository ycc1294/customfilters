import React, { useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';

interface Condition {
  id: string;
  field: string;
  operator: string;
  value: string;
}

interface ConditionGroup {
  id: string;
  logic: 'AND' | 'OR';
  conditions: Condition[];
}

interface ConditionBuilderModalProps {
  currentConditions: string;
  filterType: 'people' | 'applicants' | 'templates';
  onSave: (conditions: string) => void;
  onClose: () => void;
}

export const ConditionBuilderModal: React.FC<ConditionBuilderModalProps> = ({
  currentConditions,
  filterType,
  onSave,
  onClose
}) => {
  const [matchType, setMatchType] = useState<'ANY' | 'ALL'>('ALL');
  const [conditionGroups, setConditionGroups] = useState<ConditionGroup[]>([
    {
      id: '1',
      logic: 'AND',
      conditions: [
        { id: '1', field: '', operator: 'equals', value: '' }
      ]
    }
  ]);

  // Field options based on filter type
  const getFieldOptions = () => {
    switch (filterType) {
      case 'people':
        return [
          'Department',
          'Title',
          'Status',
          'Location',
          'Hiring Date',
          'Manager',
          'Employee Type',
          'Country'
        ];
      case 'applicants':
        return [
          'Application Status',
          'Requisition ID',
          'Experience Level',
          'Location',
          'Applied Date',
          'Recruiter',
          'Hiring Manager',
          'Priority'
        ];
      case 'templates':
        return [
          'Template Type',
          'Category',
          'Status',
          'Created Date',
          'Modified Date',
          'Author',
          'Version'
        ];
      default:
        return [];
    }
  };

  const operatorOptions = [
    { value: 'equals', label: 'equals' },
    { value: 'not_equals', label: 'does not equal' },
    { value: 'contains', label: 'contains' },
    { value: 'not_contains', label: 'does not contain' },
    { value: 'starts_with', label: 'starts with' },
    { value: 'ends_with', label: 'ends with' },
    { value: 'greater_than', label: 'greater than' },
    { value: 'less_than', label: 'less than' },
    { value: 'is_empty', label: 'is empty' },
    { value: 'is_not_empty', label: 'is not empty' }
  ];

  const addCondition = (groupId: string) => {
    setConditionGroups(prev => prev.map(group => 
      group.id === groupId 
        ? {
            ...group,
            conditions: [
              ...group.conditions,
              { id: Date.now().toString(), field: '', operator: 'equals', value: '' }
            ]
          }
        : group
    ));
  };

  const removeCondition = (groupId: string, conditionId: string) => {
    setConditionGroups(prev => prev.map(group => 
      group.id === groupId 
        ? {
            ...group,
            conditions: group.conditions.filter(c => c.id !== conditionId)
          }
        : group
    ));
  };

  const updateCondition = (groupId: string, conditionId: string, field: keyof Condition, value: string) => {
    setConditionGroups(prev => prev.map(group => 
      group.id === groupId 
        ? {
            ...group,
            conditions: group.conditions.map(condition =>
              condition.id === conditionId
                ? { ...condition, [field]: value }
                : condition
            )
          }
        : group
    ));
  };

  const addConditionGroup = () => {
    setConditionGroups(prev => [
      ...prev,
      {
        id: Date.now().toString(),
        logic: 'AND',
        conditions: [
          { id: Date.now().toString() + '_1', field: '', operator: 'equals', value: '' }
        ]
      }
    ]);
  };

  const removeConditionGroup = (groupId: string) => {
    if (conditionGroups.length > 1) {
      setConditionGroups(prev => prev.filter(group => group.id !== groupId));
    }
  };

  const buildConditionString = () => {
    const groupStrings = conditionGroups.map(group => {
      const conditionStrings = group.conditions
        .filter(condition => condition.field && condition.value)
        .map(condition => {
          const operator = operatorOptions.find(op => op.value === condition.operator)?.label || condition.operator;
          return `${condition.field} ${operator} "${condition.value}"`;
        });
      
      if (conditionStrings.length === 0) return '';
      if (conditionStrings.length === 1) return conditionStrings[0];
      
      return `(${conditionStrings.join(` ${group.logic} `)})`;
    }).filter(str => str);

    if (groupStrings.length === 0) return '';
    if (groupStrings.length === 1) return groupStrings[0];
    
    const groupLogic = matchType === 'ANY' ? 'OR' : 'AND';
    return groupStrings.join(` ${groupLogic} `);
  };

  const handleSave = () => {
    const conditionString = buildConditionString();
    onSave(conditionString);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-4xl mx-4 max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Condition Builder</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-4 h-4 text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          {/* Match Type */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Match conditions
            </label>
            <div className="flex space-x-4">
              <button
                onClick={() => setMatchType('ANY')}
                className={`px-4 py-2 rounded-lg border transition-colors ${
                  matchType === 'ANY'
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                Match ANY condition
              </button>
              <button
                onClick={() => setMatchType('ALL')}
                className={`px-4 py-2 rounded-lg border transition-colors ${
                  matchType === 'ALL'
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                Match ALL conditions
              </button>
            </div>
          </div>

          {/* Condition Groups */}
          <div className="space-y-6">
            {conditionGroups.map((group, groupIndex) => (
              <div key={group.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-medium text-gray-900">
                    Condition Group {groupIndex + 1}
                  </h3>
                  {conditionGroups.length > 1 && (
                    <button
                      onClick={() => removeConditionGroup(group.id)}
                      className="p-1 text-red-600 hover:text-red-700 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Group Logic */}
                {group.conditions.length > 1 && (
                  <div className="mb-4">
                    <label className="block text-xs font-medium text-gray-700 mb-2">
                      Group Logic
                    </label>
                    <select
                      value={group.logic}
                      onChange={(e) => {
                        setConditionGroups(prev => prev.map(g => 
                          g.id === group.id ? { ...g, logic: e.target.value as 'AND' | 'OR' } : g
                        ));
                      }}
                      className="px-3 py-1 border border-gray-300 rounded text-sm"
                    >
                      <option value="AND">AND</option>
                      <option value="OR">OR</option>
                    </select>
                  </div>
                )}

                {/* Conditions */}
                <div className="space-y-3">
                  {group.conditions.map((condition, conditionIndex) => (
                    <div key={condition.id} className="flex items-center space-x-3">
                      {conditionIndex > 0 && (
                        <span className="text-xs font-medium text-gray-500 w-8">
                          {group.logic}
                        </span>
                      )}
                      
                      <select
                        value={condition.field}
                        onChange={(e) => updateCondition(group.id, condition.id, 'field', e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      >
                        <option value="">Select field</option>
                        {getFieldOptions().map(field => (
                          <option key={field} value={field}>{field}</option>
                        ))}
                      </select>

                      <select
                        value={condition.operator}
                        onChange={(e) => updateCondition(group.id, condition.id, 'operator', e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      >
                        {operatorOptions.map(op => (
                          <option key={op.value} value={op.value}>{op.label}</option>
                        ))}
                      </select>

                      {!['is_empty', 'is_not_empty'].includes(condition.operator) && (
                        <input
                          type="text"
                          value={condition.value}
                          onChange={(e) => updateCondition(group.id, condition.id, 'value', e.target.value)}
                          placeholder="Enter value"
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                        />
                      )}

                      {group.conditions.length > 1 && (
                        <button
                          onClick={() => removeCondition(group.id, condition.id)}
                          className="p-2 text-red-600 hover:text-red-700 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                {/* Add Condition Button */}
                <button
                  onClick={() => addCondition(group.id)}
                  className="mt-3 flex items-center px-3 py-2 text-blue-600 hover:text-blue-700 transition-colors"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Add Condition
                </button>
              </div>
            ))}
          </div>

          {/* Add Group Button */}
          <button
            onClick={addConditionGroup}
            className="mt-4 flex items-center px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Condition Group
          </button>

          {/* Preview */}
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h4 className="text-sm font-medium text-gray-900 mb-2">Preview</h4>
            <div className="text-sm text-gray-700 font-mono">
              {buildConditionString() || 'No conditions set'}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end p-6 border-t border-gray-200 space-x-3">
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
            Apply Conditions
          </button>
        </div>
      </div>
    </div>
  );
};