import React, { useState } from 'react';
import { Search, Plus, MoreHorizontal, ArrowLeft, Users, Briefcase, FileText } from 'lucide-react';
import { CreateCustomFilterPanel } from './CreateCustomFilterPanel';

interface CustomFilter {
  id: string;
  name: string;
  type: 'people' | 'applicants' | 'templates';
  conditions: string;
  targetGroups: string[];
  enabled: boolean;
  createdDate: string;
  lastModified: string;
}

interface CustomFiltersViewProps {
  onBack: () => void;
}

export const CustomFiltersView: React.FC<CustomFiltersViewProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'people' | 'applicants' | 'templates'>('people');
  const [showCreatePanel, setShowCreatePanel] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Sample data for custom filters
  const customFilters: CustomFilter[] = [
    {
      id: '1',
      name: 'Active Employees in Engineering',
      type: 'people',
      conditions: 'Department = Engineering AND Status = Active',
      targetGroups: ['Engineering Team', 'All Employees'],
      enabled: true,
      createdDate: '2024-01-15',
      lastModified: '2024-01-20'
    },
    {
      id: '2',
      name: 'Remote Workers',
      type: 'people',
      conditions: 'Location = Remote OR Work Type = Remote',
      targetGroups: ['Remote Team'],
      enabled: true,
      createdDate: '2024-01-10',
      lastModified: '2024-01-18'
    },
    {
      id: '3',
      name: 'Senior Level Candidates',
      type: 'applicants',
      conditions: 'Experience >= 5 years AND Level = Senior',
      targetGroups: ['Hiring Managers', 'Recruiters'],
      enabled: false,
      createdDate: '2024-01-12',
      lastModified: '2024-01-16'
    },
    {
      id: '4',
      name: 'High Priority Applications',
      type: 'applicants',
      conditions: 'Priority = High AND Status != Rejected',
      targetGroups: ['Hiring Managers'],
      enabled: true,
      createdDate: '2024-01-08',
      lastModified: '2024-01-22'
    },
    {
      id: '5',
      name: 'Onboarding Templates',
      type: 'templates',
      conditions: 'Category = Onboarding AND Status = Active',
      targetGroups: ['HR Team', 'Managers'],
      enabled: true,
      createdDate: '2024-01-05',
      lastModified: '2024-01-14'
    }
  ];

  const tabs = [
    { id: 'people', label: 'People', icon: Users },
    { id: 'applicants', label: 'Applicants', icon: Briefcase },
    { id: 'templates', label: 'Templates', icon: FileText }
  ];

  const filteredFilters = customFilters.filter(filter => 
    filter.type === activeTab && 
    filter.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getTabTitle = () => {
    const tabLabels = {
      people: 'People',
      applicants: 'Applicants', 
      templates: 'Templates'
    };
    return `Custom Filters for ${tabLabels[activeTab]}`;
  };

  const handleCreateFilter = () => {
    setShowCreatePanel(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Main Content */}
      <div className={`flex-1 transition-all duration-300 ${showCreatePanel ? 'mr-96' : ''}`}>
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={onBack}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">{getTabTitle()}</h1>
                <p className="text-sm text-gray-600 mt-1">Create and manage custom filters</p>
              </div>
            </div>
            <button
              onClick={handleCreateFilter}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4 mr-2" />
              Custom Filter
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white border-b border-gray-200 px-6">
          <nav className="flex space-x-8">
            {tabs.map((tab) => {
              const IconComponent = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center space-x-2 py-4 border-b-2 transition-colors ${
                    isActive
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <IconComponent className="w-4 h-4" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Search and Filters */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search filters..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Filters List */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-sm font-medium text-gray-900">
                {filteredFilters.length} filter{filteredFilters.length !== 1 ? 's' : ''}
              </h3>
            </div>

            {filteredFilters.length === 0 ? (
              <div className="p-12 text-center">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  {activeTab === 'people' && <Users className="w-6 h-6 text-gray-400" />}
                  {activeTab === 'applicants' && <Briefcase className="w-6 h-6 text-gray-400" />}
                  {activeTab === 'templates' && <FileText className="w-6 h-6 text-gray-400" />}
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No custom filters found</h3>
                <p className="text-gray-500 mb-4">
                  {searchTerm 
                    ? 'Try adjusting your search criteria.'
                    : `Create your first custom filter for ${activeTab}.`
                  }
                </p>
                {!searchTerm && (
                  <button
                    onClick={handleCreateFilter}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Create Custom Filter
                  </button>
                )}
              </div>
            ) : (
              <div className="divide-y divide-gray-200">
                {filteredFilters.map((filter) => (
                  <div key={filter.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h4 className="text-lg font-medium text-gray-900">{filter.name}</h4>
                          <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                            filter.enabled 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-gray-100 text-gray-800'
                          }`}>
                            {filter.enabled ? 'Enabled' : 'Disabled'}
                          </span>
                        </div>
                        
                        <div className="space-y-2 text-sm text-gray-600">
                          <div>
                            <span className="font-medium">Conditions:</span> {filter.conditions}
                          </div>
                          <div>
                            <span className="font-medium">Target Groups:</span> {filter.targetGroups.join(', ')}
                          </div>
                          <div className="flex items-center space-x-4 text-xs text-gray-500">
                            <span>Created: {new Date(filter.createdDate).toLocaleDateString()}</span>
                            <span>Modified: {new Date(filter.lastModified).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="relative">
                        <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                          <MoreHorizontal className="w-4 h-4 text-gray-400" />
                        </button>
                        {/* Dropdown menu would be implemented here */}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Create Custom Filter Panel */}
      {showCreatePanel && (
        <CreateCustomFilterPanel
          filterType={activeTab}
          onClose={() => setShowCreatePanel(false)}
          onSave={(filterData) => {
            console.log('Saving filter:', filterData);
            setShowCreatePanel(false);
          }}
        />
      )}
    </div>
  );
};