import React, { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { DoorOpen, Users, Shield, ArrowRight, CheckCircle, MoreVertical, Edit2, Trash2, Eye, Copy, XCircle, Search, Filter, ArrowUpDown, Settings2, CheckCircle2 } from 'lucide-react';
import { Button, Dropdown, DropdownItem } from '../../components/ui';
import { CreateCheckpointModal, CheckpointFormData } from '../../components/CreateCheckpointModal';
import { CheckpointDetailsSlidePane } from '../../components/CheckpointDetailsSlidePane';
import { checkpointsData, Checkpoint } from '../../data/checkpointsData';

export const CheckpointsScreen: React.FC = () => {
  const { eventId } = useParams<{ eventId: string }>();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDetailsPane, setShowDetailsPane] = useState(false);
  const [selectedCheckpoint, setSelectedCheckpoint] = useState<Checkpoint | null>(null);
  const [checkpoints, setCheckpoints] = useState<Checkpoint[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [areaFilter, setAreaFilter] = useState<'all' | 'event' | 'session' | 'zone'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [kioskFilter, setKioskFilter] = useState<'all' | 'assigned' | 'unassigned'>('all');
  const [sortBy, setSortBy] = useState<'name' | 'status'>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [visibleColumns, setVisibleColumns] = useState({
    name: true,
    area: true,
    participants: true,
    actions: true,
    kiosk: true,
    status: true,
  });

  const handleCreateCheckpoint = (formData: CheckpointFormData) => {
    const newCheckpoint: Checkpoint = {
      id: `cp-${checkpoints.length + 1}`,
      event_id: eventId || '',
      name: formData.name,
      area_type: formData.area_type,
      area_name: formData.area_type === 'event' ? 'Event Level' : formData.area_type === 'session' ? 'Session Area' : 'Zone Area',
      participant_filter: formData.participant_filter,
      actions_allowed: formData.actions_allowed,
      is_active: true,
      created_at: new Date().toISOString()
    };

    setCheckpoints([newCheckpoint, ...checkpoints]);
    setShowCreateModal(false);
  };

  const handleMarkInactive = (checkpointId: string) => {
    setCheckpoints(checkpoints.map(cp =>
      cp.id === checkpointId ? { ...cp, is_active: false } : cp
    ));
  };

  const handleMarkActive = (checkpointId: string) => {
    setCheckpoints(checkpoints.map(cp =>
      cp.id === checkpointId ? { ...cp, is_active: true } : cp
    ));
  };

  const handleDelete = (checkpointId: string) => {
    setCheckpoints(checkpoints.filter(cp => cp.id !== checkpointId));
  };

  const handlePopulateData = () => {
    setCheckpoints(checkpointsData);
  };

  const handleViewCheckpoint = (checkpoint: Checkpoint) => {
    setSelectedCheckpoint(checkpoint);
    setShowDetailsPane(true);
  };

  const handleCloseDetailsPane = () => {
    setShowDetailsPane(false);
    setSelectedCheckpoint(null);
  };

  const handleEditFromDetails = (checkpoint: Checkpoint) => {
    console.log('Edit checkpoint:', checkpoint);
    setShowDetailsPane(false);
  };

  const handleCloneFromDetails = (checkpoint: Checkpoint) => {
    const newCheckpoint: Checkpoint = {
      ...checkpoint,
      id: `cp-${checkpoints.length + 1}`,
      name: `${checkpoint.name} (Copy)`,
      created_at: new Date().toISOString()
    };
    setCheckpoints([newCheckpoint, ...checkpoints]);
    setShowDetailsPane(false);
  };

  const handleMarkActiveFromDetails = (checkpoint: Checkpoint) => {
    handleMarkActive(checkpoint.id);
    setSelectedCheckpoint({ ...checkpoint, is_active: true });
  };

  const handleMarkInactiveFromDetails = (checkpoint: Checkpoint) => {
    handleMarkInactive(checkpoint.id);
    setSelectedCheckpoint({ ...checkpoint, is_active: false });
  };

  const handleDeleteFromDetails = (checkpoint: Checkpoint) => {
    handleDelete(checkpoint.id);
    setShowDetailsPane(false);
  };

  const filteredAndSortedCheckpoints = useMemo(() => {
    let result = [...checkpoints];

    // Apply search filter
    if (searchQuery) {
      result = result.filter(cp =>
        cp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cp.area_name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply area filter
    if (areaFilter !== 'all') {
      result = result.filter(cp => cp.area_type === areaFilter);
    }

    // Apply status filter
    if (statusFilter !== 'all') {
      result = result.filter(cp =>
        statusFilter === 'active' ? cp.is_active : !cp.is_active
      );
    }

    // Apply kiosk filter
    if (kioskFilter !== 'all') {
      result = result.filter(cp =>
        kioskFilter === 'assigned' ? !!cp.associated_kiosk : !cp.associated_kiosk
      );
    }

    // Apply sorting
    result.sort((a, b) => {
      let comparison = 0;

      switch (sortBy) {
        case 'name':
          comparison = a.name.localeCompare(b.name);
          break;
        case 'status':
          comparison = (a.is_active === b.is_active) ? 0 : a.is_active ? -1 : 1;
          break;
      }

      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [checkpoints, searchQuery, areaFilter, statusFilter, kioskFilter, sortBy, sortOrder]);

  const getActionsLabel = (actions: string) => {
    switch (actions) {
      case 'check_in':
        return 'Check In Only';
      case 'check_out':
        return 'Check Out Only';
      case 'both':
        return 'Check In & Check Out';
      default:
        return actions;
    }
  };

  const getParticipantsLabel = (filter: any) => {
    if (filter?.all_participants) {
      return 'All Participants';
    }

    const categories = [];
    if (filter?.attendees?.length > 0) {
      categories.push(...filter.attendees);
    }
    if (filter?.exhibitors?.length > 0) {
      categories.push(...filter.exhibitors);
    }
    if (filter?.sponsors?.length > 0) {
      categories.push(...filter.sponsors);
    }
    if (filter?.speakers?.length > 0) {
      categories.push(...filter.speakers);
    }

    if (categories.length === 0) {
      return 'No Participants Selected';
    }

    if (categories.length === 1) {
      return categories[0];
    }

    if (categories.length > 2) {
      return `${categories.slice(0, 2).join(', ')} +${categories.length - 2} more`;
    }

    return categories.join(', ');
  };

  if (checkpoints.length === 0) {
    return (
      <>
        <div className="h-full bg-gray-50 flex items-center justify-center p-8">
          <div className="max-w-3xl w-full">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12">
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl flex items-center justify-center mb-6">
                  <DoorOpen size={40} className="text-blue-600" />
                </div>

                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                  No Checkpoints Configured
                </h2>

                <p className="text-base text-gray-600 mb-8 max-w-xl leading-relaxed">
                  Checkpoints are entry gates for check-in that allow you to manage multiple entry points for your event. Direct different ticket holders to specific checkpoints for streamlined access control.
                </p>

                <div className="bg-gray-50 rounded-lg p-8 mb-8 w-full">
                  <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-6">
                    How Checkpoints Work
                  </h3>

                  <div className="flex items-center justify-center gap-6">
                    <div className="flex flex-col items-center gap-3 flex-1">
                      <div className="w-14 h-14 bg-white rounded-xl shadow-sm border border-gray-200 flex items-center justify-center">
                        <DoorOpen size={24} className="text-blue-600" />
                      </div>
                      <div className="text-center">
                        <div className="text-sm font-semibold text-gray-900 mb-1">
                          Create Checkpoint
                        </div>
                        <div className="text-xs text-gray-600">
                          Set up entry gates
                        </div>
                      </div>
                    </div>

                    <ArrowRight size={20} className="text-gray-400 flex-shrink-0 mt-[-24px]" />

                    <div className="flex flex-col items-center gap-3 flex-1">
                      <div className="w-14 h-14 bg-white rounded-xl shadow-sm border border-gray-200 flex items-center justify-center">
                        <Shield size={24} className="text-blue-600" />
                      </div>
                      <div className="text-center">
                        <div className="text-sm font-semibold text-gray-900 mb-1">
                          Assign Access
                        </div>
                        <div className="text-xs text-gray-600">
                          Link ticket classes
                        </div>
                      </div>
                    </div>

                    <ArrowRight size={20} className="text-gray-400 flex-shrink-0 mt-[-24px]" />

                    <div className="flex flex-col items-center gap-3 flex-1">
                      <div className="w-14 h-14 bg-white rounded-xl shadow-sm border border-gray-200 flex items-center justify-center">
                        <Users size={24} className="text-blue-600" />
                      </div>
                      <div className="text-center">
                        <div className="text-sm font-semibold text-gray-900 mb-1">
                          Check In Attendees
                        </div>
                        <div className="text-xs text-gray-600">
                          At designated entry
                        </div>
                      </div>
                    </div>

                    <ArrowRight size={20} className="text-gray-400 flex-shrink-0 mt-[-24px]" />

                    <div className="flex flex-col items-center gap-3 flex-1">
                      <div className="w-14 h-14 bg-white rounded-xl shadow-sm border border-gray-200 flex items-center justify-center">
                        <CheckCircle size={24} className="text-green-600" />
                      </div>
                      <div className="text-center">
                        <div className="text-sm font-semibold text-gray-900 mb-1">
                          Track Activity
                        </div>
                        <div className="text-xs text-gray-600">
                          Monitor all entries
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 w-full max-w-sm">
                  <Button variant="primary" className="w-full gap-2" onClick={() => setShowCreateModal(true)}>
                    <DoorOpen size={18} />
                    <span>Configure Checkpoints</span>
                  </Button>
                  <Button variant="secondary" className="w-full gap-2" onClick={handlePopulateData}>
                    <span>Populate Data</span>
                  </Button>
                  <p className="text-xs text-gray-500">
                    Example: VIP Entrance, General Entrance, Speaker Entry, Staff Access
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <CreateCheckpointModal
          isOpen={showCreateModal}
          onClose={() => setShowCreateModal(false)}
          onSave={handleCreateCheckpoint}
          eventId={eventId || ''}
        />
      </>
    );
  }

  return (
    <>
      <div className="h-full bg-gray-50 flex flex-col">
        <div className="bg-white border-b border-gray-200 px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Checkpoints</h1>
              <p className="text-sm text-gray-600 mt-1">
                Manage entry gates and access control for your event
              </p>
            </div>
            <Button variant="primary" className="gap-2" onClick={() => setShowCreateModal(true)}>
              <DoorOpen size={18} />
              <span>Create Checkpoint</span>
            </Button>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-8">
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
            {/* Toolbar */}
            <div className="border-b border-gray-200 p-4">
              <div className="flex items-center gap-3">
                {/* Search */}
                <div className="flex-1 relative">
                  <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search checkpoints..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
                  />
                </div>

                {/* Filter */}
                <Dropdown
                  trigger={
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Filter">
                      <Filter size={20} className="text-gray-600" />
                    </button>
                  }
                  width="w-64"
                  maxHeight="max-h-[400px]"
                >
                  <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase">Checkpoint Area</div>
                  <DropdownItem onClick={() => setAreaFilter('all')}>
                    <div className="flex items-center gap-2">
                      {areaFilter === 'all' && <CheckCircle2 size={16} className="text-blue-600" />}
                      {areaFilter !== 'all' && <div className="w-4 h-4" />}
                      <span>All Areas</span>
                    </div>
                  </DropdownItem>
                  <DropdownItem onClick={() => setAreaFilter('event')}>
                    <div className="flex items-center gap-2">
                      {areaFilter === 'event' && <CheckCircle2 size={16} className="text-blue-600" />}
                      {areaFilter !== 'event' && <div className="w-4 h-4" />}
                      <span>Event Level</span>
                    </div>
                  </DropdownItem>
                  <DropdownItem onClick={() => setAreaFilter('session')}>
                    <div className="flex items-center gap-2">
                      {areaFilter === 'session' && <CheckCircle2 size={16} className="text-blue-600" />}
                      {areaFilter !== 'session' && <div className="w-4 h-4" />}
                      <span>Session Level</span>
                    </div>
                  </DropdownItem>
                  <DropdownItem onClick={() => setAreaFilter('zone')}>
                    <div className="flex items-center gap-2">
                      {areaFilter === 'zone' && <CheckCircle2 size={16} className="text-blue-600" />}
                      {areaFilter !== 'zone' && <div className="w-4 h-4" />}
                      <span>Zone Level</span>
                    </div>
                  </DropdownItem>

                  <div className="border-t border-gray-200 my-1"></div>
                  <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase">Status</div>
                  <DropdownItem onClick={() => setStatusFilter('all')}>
                    <div className="flex items-center gap-2">
                      {statusFilter === 'all' && <CheckCircle2 size={16} className="text-blue-600" />}
                      {statusFilter !== 'all' && <div className="w-4 h-4" />}
                      <span>All Status</span>
                    </div>
                  </DropdownItem>
                  <DropdownItem onClick={() => setStatusFilter('active')}>
                    <div className="flex items-center gap-2">
                      {statusFilter === 'active' && <CheckCircle2 size={16} className="text-blue-600" />}
                      {statusFilter !== 'active' && <div className="w-4 h-4" />}
                      <span>Active Only</span>
                    </div>
                  </DropdownItem>
                  <DropdownItem onClick={() => setStatusFilter('inactive')}>
                    <div className="flex items-center gap-2">
                      {statusFilter === 'inactive' && <CheckCircle2 size={16} className="text-blue-600" />}
                      {statusFilter !== 'inactive' && <div className="w-4 h-4" />}
                      <span>Inactive Only</span>
                    </div>
                  </DropdownItem>

                  <div className="border-t border-gray-200 my-1"></div>
                  <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase">Kiosk Assignment</div>
                  <DropdownItem onClick={() => setKioskFilter('all')}>
                    <div className="flex items-center gap-2">
                      {kioskFilter === 'all' && <CheckCircle2 size={16} className="text-blue-600" />}
                      {kioskFilter !== 'all' && <div className="w-4 h-4" />}
                      <span>All Checkpoints</span>
                    </div>
                  </DropdownItem>
                  <DropdownItem onClick={() => setKioskFilter('assigned')}>
                    <div className="flex items-center gap-2">
                      {kioskFilter === 'assigned' && <CheckCircle2 size={16} className="text-blue-600" />}
                      {kioskFilter !== 'assigned' && <div className="w-4 h-4" />}
                      <span>Assigned Only</span>
                    </div>
                  </DropdownItem>
                  <DropdownItem onClick={() => setKioskFilter('unassigned')}>
                    <div className="flex items-center gap-2">
                      {kioskFilter === 'unassigned' && <CheckCircle2 size={16} className="text-blue-600" />}
                      {kioskFilter !== 'unassigned' && <div className="w-4 h-4" />}
                      <span>Unassigned Only</span>
                    </div>
                  </DropdownItem>
                </Dropdown>

                {/* Sort */}
                <Dropdown
                  trigger={
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Sort">
                      <ArrowUpDown size={20} className="text-gray-600" />
                    </button>
                  }
                >
                  <DropdownItem onClick={() => { setSortBy('name'); setSortOrder('asc'); }}>Name (A-Z)</DropdownItem>
                  <DropdownItem onClick={() => { setSortBy('name'); setSortOrder('desc'); }}>Name (Z-A)</DropdownItem>
                  <DropdownItem onClick={() => { setSortBy('status'); setSortOrder('asc'); }}>Status (Active First)</DropdownItem>
                  <DropdownItem onClick={() => { setSortBy('status'); setSortOrder('desc'); }}>Status (Inactive First)</DropdownItem>
                </Dropdown>

                {/* Column Customization */}
                <Dropdown
                  trigger={
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Columns">
                      <Settings2 size={20} className="text-gray-600" />
                    </button>
                  }
                >
                  <DropdownItem onClick={() => setVisibleColumns({ ...visibleColumns, name: !visibleColumns.name })}>
                    <div className="flex items-center gap-2">
                      {visibleColumns.name && <CheckCircle2 size={16} className="text-blue-600" />}
                      {!visibleColumns.name && <div className="w-4 h-4" />}
                      <span>Checkpoint Name</span>
                    </div>
                  </DropdownItem>
                  <DropdownItem onClick={() => setVisibleColumns({ ...visibleColumns, area: !visibleColumns.area })}>
                    <div className="flex items-center gap-2">
                      {visibleColumns.area && <CheckCircle2 size={16} className="text-blue-600" />}
                      {!visibleColumns.area && <div className="w-4 h-4" />}
                      <span>Checkpoint Area</span>
                    </div>
                  </DropdownItem>
                  <DropdownItem onClick={() => setVisibleColumns({ ...visibleColumns, participants: !visibleColumns.participants })}>
                    <div className="flex items-center gap-2">
                      {visibleColumns.participants && <CheckCircle2 size={16} className="text-blue-600" />}
                      {!visibleColumns.participants && <div className="w-4 h-4" />}
                      <span>Applicable Participants</span>
                    </div>
                  </DropdownItem>
                  <DropdownItem onClick={() => setVisibleColumns({ ...visibleColumns, actions: !visibleColumns.actions })}>
                    <div className="flex items-center gap-2">
                      {visibleColumns.actions && <CheckCircle2 size={16} className="text-blue-600" />}
                      {!visibleColumns.actions && <div className="w-4 h-4" />}
                      <span>Actions Allowed</span>
                    </div>
                  </DropdownItem>
                  <DropdownItem onClick={() => setVisibleColumns({ ...visibleColumns, kiosk: !visibleColumns.kiosk })}>
                    <div className="flex items-center gap-2">
                      {visibleColumns.kiosk && <CheckCircle2 size={16} className="text-blue-600" />}
                      {!visibleColumns.kiosk && <div className="w-4 h-4" />}
                      <span>Associated Kiosk</span>
                    </div>
                  </DropdownItem>
                  <DropdownItem onClick={() => setVisibleColumns({ ...visibleColumns, status: !visibleColumns.status })}>
                    <div className="flex items-center gap-2">
                      {visibleColumns.status && <CheckCircle2 size={16} className="text-blue-600" />}
                      {!visibleColumns.status && <div className="w-4 h-4" />}
                      <span>Status</span>
                    </div>
                  </DropdownItem>
                </Dropdown>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    {visibleColumns.name && (
                      <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-700 uppercase tracking-wide">
                        Checkpoint Name
                      </th>
                    )}
                    {visibleColumns.area && (
                      <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-700 uppercase tracking-wide">
                        Checkpoint Area
                      </th>
                    )}
                    {visibleColumns.participants && (
                      <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-700 uppercase tracking-wide">
                        Applicable Participants
                      </th>
                    )}
                    {visibleColumns.actions && (
                      <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-700 uppercase tracking-wide">
                        Actions Allowed
                      </th>
                    )}
                    {visibleColumns.kiosk && (
                      <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-700 uppercase tracking-wide">
                        Associated Kiosk
                      </th>
                    )}
                    {visibleColumns.status && (
                      <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-700 uppercase tracking-wide">
                        Status
                      </th>
                    )}
                    <th className="px-6 py-3.5 text-right text-xs font-semibold text-gray-700 uppercase tracking-wide">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredAndSortedCheckpoints.map((checkpoint) => (
                    <tr key={checkpoint.id} className="hover:bg-gray-50 transition-colors">
                      {visibleColumns.name && (
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                              <DoorOpen size={20} className="text-blue-600" />
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-gray-900">{checkpoint.name}</div>
                            </div>
                          </div>
                        </td>
                      )}
                      {visibleColumns.area && (
                        <td className="px-6 py-4">
                          <div>
                            <div className="text-sm text-gray-900">{checkpoint.area_name}</div>
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800 mt-1">
                              {checkpoint.area_type.charAt(0).toUpperCase() + checkpoint.area_type.slice(1)} Level
                            </span>
                          </div>
                        </td>
                      )}
                      {visibleColumns.participants && (
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">
                            {getParticipantsLabel(checkpoint.participant_filter)}
                          </div>
                        </td>
                      )}
                      {visibleColumns.actions && (
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">
                            {getActionsLabel(checkpoint.actions_allowed)}
                          </div>
                        </td>
                      )}
                      {visibleColumns.kiosk && (
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">
                            {checkpoint.associated_kiosk || (
                              <span className="text-gray-400 italic">Not assigned</span>
                            )}
                          </div>
                        </td>
                      )}
                      {visibleColumns.status && (
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                              checkpoint.is_active
                                ? 'bg-green-100 text-green-700'
                                : 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {checkpoint.is_active ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                      )}
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="secondary"
                            size="sm"
                            className="gap-1.5"
                            onClick={() => handleViewCheckpoint(checkpoint)}
                          >
                            <Eye size={16} />
                            <span>View</span>
                          </Button>
                          <Dropdown
                            trigger={
                              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                                <MoreVertical size={18} className="text-gray-600" />
                              </button>
                            }
                          >
                            <DropdownItem icon={<Edit2 size={16} />}>Edit</DropdownItem>
                            <DropdownItem icon={<Copy size={16} />}>Clone</DropdownItem>
                            {checkpoint.is_active ? (
                              <DropdownItem
                                icon={<XCircle size={16} />}
                                danger
                                onClick={() => handleMarkInactive(checkpoint.id)}
                              >
                                Mark as Inactive
                              </DropdownItem>
                            ) : (
                              <DropdownItem
                                icon={<CheckCircle2 size={16} />}
                                onClick={() => handleMarkActive(checkpoint.id)}
                              >
                                Mark as Active
                              </DropdownItem>
                            )}
                            <DropdownItem
                              icon={<Trash2 size={16} />}
                              danger
                              onClick={() => handleDelete(checkpoint.id)}
                            >
                              Delete
                            </DropdownItem>
                          </Dropdown>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <CreateCheckpointModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSave={handleCreateCheckpoint}
        eventId={eventId || ''}
      />

      <CheckpointDetailsSlidePane
        isOpen={showDetailsPane}
        onClose={handleCloseDetailsPane}
        checkpoint={selectedCheckpoint}
        onEdit={handleEditFromDetails}
        onClone={handleCloneFromDetails}
        onMarkActive={handleMarkActiveFromDetails}
        onMarkInactive={handleMarkInactiveFromDetails}
        onDelete={handleDeleteFromDetails}
      />
    </>
  );
};
