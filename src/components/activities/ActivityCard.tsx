import React, { useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Clock, 
  Star, 
  Target, 
  CheckCircle, 
  XCircle, 
  Play, 
  Pause, 
  RotateCcw,
  Edit3,
  Trash2,
  MoreHorizontal,
  ArrowRight,
  ArrowLeft,
  ArrowUp,
  ArrowDown,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  ChevronLeft,
  Info,
  Lightbulb,
  Heart,
  Zap,
  Users,
  Award,
  Calendar,
  MessageCircle,
  Share2,
  Download,
  Upload,
  Copy,
  Link,
  ExternalLink,
  Bookmark,
  BookmarkCheck,
  BookmarkPlus,
  BookmarkMinus,
  BookmarkX,
  Archive,
  ArchiveRestore,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Settings,
  Filter,
  Search,
  Plus,
  Minus,
  X,
  Check,
  AlertCircle,
  AlertTriangle,
  CheckCircle as CheckCircleIcon,
  XCircle as XCircleIcon,
  Info as InfoIcon,
  Lightbulb as LightbulbIcon,
  Heart as HeartIcon,
  Zap as ZapIcon,
  Users as UsersIcon,
  Award as AwardIcon,
  Calendar as CalendarIcon,
  MessageCircle as MessageCircleIcon,
  Share2 as Share2Icon,
  Download as DownloadIcon,
  Upload as UploadIcon,
  Copy as CopyIcon,
  Link as LinkIcon,
  ExternalLink as ExternalLinkIcon,
  Bookmark as BookmarkIcon,
  BookmarkCheck as BookmarkCheckIcon,
  BookmarkPlus as BookmarkPlusIcon,
  BookmarkMinus as BookmarkMinusIcon,
  BookmarkX as BookmarkXIcon,
  Archive as ArchiveIcon,
  ArchiveRestore as ArchiveRestoreIcon,
  Eye as EyeIcon,
  EyeOff as EyeOffIcon,
  Lock as LockIcon,
  Unlock as UnlockIcon,
  Settings as SettingsIcon,
  Filter as FilterIcon,
  Search as SearchIcon,
  Plus as PlusIcon,
  Minus as MinusIcon,
  X as XIcon,
  Check as CheckIcon,
  AlertCircle as AlertCircleIcon,
  AlertTriangle as AlertTriangleIcon
} from 'lucide-react';
import { UserActivity, ActivityStatus } from '@/types';
import { cn, getCategoryColor, getCategoryIcon, getDifficultyColor, formatRelativeTime } from '@/lib/utils';

interface ActivityCardProps {
  activity: UserActivity;
  onUpdate: (activityId: string, updates: Partial<UserActivity>) => void;
  onDelete: (activityId: string) => void;
  onMove?: (activityId: string, newStatus: ActivityStatus) => void;
  isDragging?: boolean;
  showActions?: boolean;
  showProgress?: boolean;
  compact?: boolean;
  variant?: 'default' | 'compact' | 'detailed' | 'minimal';
  className?: string;
}

const ActivityCard: React.FC<ActivityCardProps> = ({
  activity,
  onUpdate,
  onDelete,
  onMove,
  isDragging = false,
  showActions = true,
  showProgress = true,
  compact = false,
  variant = 'default',
  className
}) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // ✅ Calculate activity progress
  const progress = useMemo(() => {
    if (activity.status === 'completed') return 100;
    if (activity.status === 'in_progress') return 50;
    if (activity.status === 'skipped') return 0;
    return 0;
  }, [activity.status]);

  // ✅ Get status color
  const getStatusColor = useCallback((status: ActivityStatus) => {
    const colors = {
      todo: 'bg-gray-100 text-gray-800 border-gray-200',
      in_progress: 'bg-blue-100 text-blue-800 border-blue-200',
      completed: 'bg-green-100 text-green-800 border-green-200',
      skipped: 'bg-red-100 text-red-800 border-red-200'
    };
    return colors[status] || colors.todo;
  }, []);

  // ✅ Get status icon
  const getStatusIcon = useCallback((status: ActivityStatus) => {
    const icons = {
      todo: Target,
      in_progress: Play,
      completed: CheckCircle,
      skipped: XCircle
    };
    return icons[status] || Target;
  }, []);

  // ✅ Handle status change
  const handleStatusChange = useCallback((newStatus: ActivityStatus) => {
    onUpdate(activity.id, { 
      status: newStatus,
      completedDate: newStatus === 'completed' ? new Date() : undefined
    });
    
    if (onMove) {
      onMove(activity.id, newStatus);
    }
  }, [activity.id, onUpdate, onMove]);

  // ✅ Handle rating change
  const handleRatingChange = useCallback((rating: number) => {
    onUpdate(activity.id, { rating });
  }, [activity.id, onUpdate]);

  // ✅ Handle notes update
  const handleNotesUpdate = useCallback((notes: string) => {
    onUpdate(activity.id, { notes });
  }, [activity.id, onUpdate]);

  if (compact) {
    return (
      <motion.div
        className={cn(
          "p-3 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-all cursor-pointer",
          isDragging && "opacity-50 rotate-2 scale-105",
          className
        )}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setIsFlipped(!isFlipped)}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg">{getCategoryIcon(activity.activity.category)}</span>
            <span className="font-medium text-gray-900 text-sm">{activity.activity.name}</span>
          </div>
          <Badge className={getStatusColor(activity.status)}>
            {activity.status}
          </Badge>
        </div>
      </motion.div>
    );
  }

  if (variant === 'minimal') {
    return (
      <div className={cn("flex items-center gap-2 p-2", className)}>
        <span className="text-sm">{getCategoryIcon(activity.activity.category)}</span>
        <span className="font-medium text-gray-900 text-sm">{activity.activity.name}</span>
        <Badge variant="outline" className="text-xs">
          {activity.activity.difficulty}
        </Badge>
      </div>
    );
  }

  return (
    <motion.div
      className={cn(
        "relative",
        isDragging && "opacity-50 rotate-2 scale-105",
        className
      )}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <Card className="overflow-hidden hover:shadow-lg transition-all">
        <CardContent className="p-4">
          {/* Front Side */}
          <AnimatePresence mode="wait">
            {!isFlipped ? (
              <motion.div
                key="front"
                initial={{ rotateY: 0 }}
                exit={{ rotateY: 90 }}
                transition={{ duration: 0.3 }}
                className="space-y-3"
              >
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{getCategoryIcon(activity.activity.category)}</span>
                    <div>
                      <h3 className="font-semibold text-gray-900">{activity.activity.name}</h3>
                      <p className="text-sm text-gray-600">{activity.activity.category}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Badge className={getStatusColor(activity.status)}>
                      {activity.status}
                    </Badge>
                    {showActions && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setIsFlipped(true)}
                      >
                        <Info className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-600 line-clamp-2">
                  {activity.activity.description}
                </p>

                {/* Meta Info */}
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{activity.activity.estimatedTime} min</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3" />
                    <span>{activity.activity.points} pts</span>
                  </div>
                  <Badge variant="outline" className={getDifficultyColor(activity.activity.difficulty)}>
                    {activity.activity.difficulty}
                  </Badge>
                </div>

                {/* Progress */}
                {showProgress && (
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-500">Progress</span>
                      <span className="text-xs text-gray-500">{progress}%</span>
                    </div>
                    <Progress value={progress} className="h-2" />
                  </div>
                )}

                {/* Actions */}
                {showActions && (
                  <div className="flex gap-2 pt-2">
                    {activity.status === 'todo' && (
                      <Button
                        size="sm"
                        onClick={() => handleStatusChange('in_progress')}
                        className="flex-1"
                      >
                        <Play className="w-3 h-3 mr-1" />
                        Start
                      </Button>
                    )}
                    
                    {activity.status === 'in_progress' && (
                      <>
                        <Button
                          size="sm"
                          onClick={() => handleStatusChange('completed')}
                          className="flex-1"
                        >
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Complete
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleStatusChange('skipped')}
                        >
                          <XCircle className="w-3 h-3 mr-1" />
                          Skip
                        </Button>
                      </>
                    )}
                    
                    {activity.status === 'completed' && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleStatusChange('todo')}
                        className="flex-1"
                      >
                        <RotateCcw className="w-3 h-3 mr-1" />
                        Restart
                      </Button>
                    )}
                    
                    {activity.status === 'skipped' && (
                      <Button
                        size="sm"
                        onClick={() => handleStatusChange('todo')}
                        className="flex-1"
                      >
                        <Play className="w-3 h-3 mr-1" />
                        Retry
                      </Button>
                    )}
                  </div>
                )}

                {/* Rating */}
                {activity.status === 'completed' && activity.rating && (
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={cn(
                          "w-4 h-4",
                          star <= (activity.rating || 0) ? "text-yellow-400 fill-current" : "text-gray-300"
                        )}
                      />
                    ))}
                    <span className="text-xs text-gray-500 ml-2">
                      {activity.rating}/5
                    </span>
                  </div>
                )}
              </motion.div>
            ) : (
              /* Back Side */
              <motion.div
                key="back"
                initial={{ rotateY: -90 }}
                animate={{ rotateY: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                {/* Header */}
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900">Instructions</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsFlipped(false)}
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </Button>
                </div>

                {/* Instructions */}
                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">How to do this activity:</h4>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {activity.activity.instructions}
                    </p>
                  </div>

                  {/* Variations */}
                  {activity.activity.variations.length > 0 && (
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Variations:</h4>
                      <ul className="text-sm text-gray-700 space-y-1">
                        {activity.activity.variations.map((variation, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <span className="text-blue-500 mt-1">•</span>
                            <span>{variation}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Tags */}
                  {activity.activity.tags.length > 0 && (
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Tags:</h4>
                      <div className="flex flex-wrap gap-1">
                        {activity.activity.tags.map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Notes */}
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Your Notes:</h4>
                  <textarea
                    value={activity.notes || ''}
                    onChange={(e) => handleNotesUpdate(e.target.value)}
                    placeholder="Add your thoughts or experiences..."
                    className="w-full p-2 border border-gray-300 rounded-lg text-sm resize-none"
                    rows={3}
                  />
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                  <Button
                    size="sm"
                    onClick={() => setIsFlipped(false)}
                    className="flex-1"
                  >
                    <ArrowLeft className="w-3 h-3 mr-1" />
                    Back
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onDelete(activity.id)}
                  >
                    <Trash2 className="w-3 h-3 mr-1" />
                    Delete
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ActivityCard;
