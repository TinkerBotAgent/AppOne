import React, { useState, useCallback, useMemo } from 'react';
import { DndContext, DragEndEvent, DragOverEvent, DragStartEvent, DragOverlay } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { KanbanColumn, UserActivity, ActivityStatus } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, MoreHorizontal, Filter, Search } from 'lucide-react';
import KanbanColumnComponent from './KanbanColumn';
import ActivityCard from './ActivityCard';
import { createPortal } from 'react-dom';

interface KanbanBoardProps {
  activities: UserActivity[];
  onActivityMove: (activityId: string, newStatus: ActivityStatus, newIndex: number) => void;
  onActivityCreate: (activity: Partial<UserActivity>) => void;
  onActivityUpdate: (activityId: string, updates: Partial<UserActivity>) => void;
  onActivityDelete: (activityId: string) => void;
  isLoading?: boolean;
  showFilters?: boolean;
  showSearch?: boolean;
}

const KanbanBoard: React.FC<KanbanBoardProps> = ({
  activities,
  onActivityMove,
  onActivityCreate,
  onActivityUpdate,
  onActivityDelete,
  isLoading = false,
  showFilters = true,
  showSearch = true
}) => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');

  // ✅ Create columns based on activity status
  const columns = useMemo(() => {
    const statuses: { status: ActivityStatus; title: string; color: string }[] = [
      { status: 'todo', title: 'To Do', color: 'bg-slate-100' },
      { status: 'in_progress', title: 'In Progress', color: 'bg-blue-100' },
      { status: 'completed', title: 'Completed', color: 'bg-green-100' },
      { status: 'skipped', title: 'Skipped', color: 'bg-gray-100' }
    ];

    return statuses.map(({ status, title, color }) => ({
      id: status,
      name: title,
      status,
      order: statuses.indexOf({ status, title, color }),
      activities: activities
        .filter(activity => activity.status === status)
        .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()),
      maxItems: status === 'completed' ? 50 : undefined // Limit completed items
    }));
  }, [activities]);

  // ✅ Filter activities based on search and filters
  const filteredColumns = useMemo(() => {
    return columns.map(column => ({
      ...column,
      activities: column.activities.filter(activity => {
        const matchesSearch = activity.activity.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            activity.activity.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'all' || activity.activity.category === selectedCategory;
        const matchesDifficulty = selectedDifficulty === 'all' || activity.activity.difficulty === selectedDifficulty;
        
        return matchesSearch && matchesCategory && matchesDifficulty;
      })
    }));
  }, [columns, searchTerm, selectedCategory, selectedDifficulty]);

  // ✅ Handle drag start
  const handleDragStart = useCallback((event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  }, []);

  // ✅ Handle drag over
  const handleDragOver = useCallback((event: DragOverEvent) => {
    // Handle drag over logic if needed
  }, []);

  // ✅ Handle drag end
  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event;
    
    if (!over) {
      setActiveId(null);
      return;
    }

    const activeId = active.id as string;
    const overId = over.id as string;
    
    // Find the activity being dragged
    const activeActivity = activities.find(activity => activity.id === activeId);
    if (!activeActivity) return;

    // Determine new status based on drop target
    let newStatus: ActivityStatus;
    let newIndex = 0;

    if (overId.startsWith('column-')) {
      // Dropped on a column
      newStatus = overId.replace('column-', '') as ActivityStatus;
      newIndex = 0;
    } else {
      // Dropped on another activity
      const overActivity = activities.find(activity => activity.id === overId);
      if (!overActivity) return;
      
      newStatus = overActivity.status;
      newIndex = activities.filter(a => a.status === newStatus).indexOf(overActivity);
    }

    // Only move if status actually changed
    if (activeActivity.status !== newStatus) {
      onActivityMove(activeId, newStatus, newIndex);
    }

    setActiveId(null);
  }, [activities, onActivityMove]);

  // ✅ Get active activity for drag overlay
  const activeActivity = useMemo(() => {
    return activities.find(activity => activity.id === activeId);
  }, [activities, activeId]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Header with search and filters */}
      {(showSearch || showFilters) && (
        <div className="mb-6 p-4 bg-white rounded-lg shadow-sm border">
          <div className="flex flex-col sm:flex-row gap-4">
            {showSearch && (
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search activities..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            )}
            
            {showFilters && (
              <div className="flex gap-2">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Categories</option>
                  <option value="physical">Physical</option>
                  <option value="mental">Mental</option>
                  <option value="emotional">Emotional</option>
                  <option value="social">Social</option>
                  <option value="spiritual">Spiritual</option>
                  <option value="creative">Creative</option>
                  <option value="environmental">Environmental</option>
                  <option value="professional">Professional</option>
                </select>
                
                <select
                  value={selectedDifficulty}
                  onChange={(e) => setSelectedDifficulty(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Difficulties</option>
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                  <option value="expert">Expert</option>
                </select>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Kanban Board */}
      <DndContext
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredColumns.map((column) => (
            <KanbanColumnComponent
              key={column.id}
              column={column}
              onActivityCreate={onActivityCreate}
              onActivityUpdate={onActivityUpdate}
              onActivityDelete={onActivityDelete}
            />
          ))}
        </div>

        {/* Drag Overlay */}
        {createPortal(
          <DragOverlay>
            {activeActivity ? (
              <div className="opacity-50">
                <ActivityCard
                  activity={activeActivity}
                  onUpdate={onActivityUpdate}
                  onDelete={onActivityDelete}
                  isDragging={true}
                />
              </div>
            ) : null}
          </DragOverlay>,
          document.body
        )}
      </DndContext>

      {/* Empty State */}
      {activities.length === 0 && (
        <div className="text-center py-12">
          <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center">
            <Plus className="w-12 h-12 text-blue-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No activities yet</h3>
          <p className="text-gray-600 mb-6">Start your self-care journey by adding your first activity!</p>
          <Button
            onClick={() => onActivityCreate({})}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
          >
            Add Your First Activity
          </Button>
        </div>
      )}
    </div>
  );
};

export default KanbanBoard;
