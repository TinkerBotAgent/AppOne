import React, { useState, useCallback, useMemo } from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Plus, 
  MoreHorizontal, 
  Filter, 
  Search,
  Target,
  Play,
  CheckCircle,
  XCircle,
  Clock,
  Star,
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
  Filter as FilterIcon,
  Search as SearchIcon,
  Plus as PlusIcon,
  Minus as MinusIcon,
  X,
  Check,
  AlertCircle,
  AlertTriangle,
  CheckCircle as CheckCircleIcon,
  XCircle as XCircleIcon,
  Info,
  Lightbulb,
  Heart,
  Zap,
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
  Filter as FilterIconAlt,
  Search as SearchIconAlt,
  Plus as PlusIconAlt,
  Minus as MinusIconAlt,
  X as XIcon,
  Check as CheckIcon,
  AlertCircle as AlertCircleIcon,
  AlertTriangle as AlertTriangleIcon,
  Info as InfoIcon,
  Lightbulb as LightbulbIcon,
  Heart as HeartIcon,
  Zap as ZapIcon,
  Users as UsersIconAlt,
  Award as AwardIconAlt,
  Calendar as CalendarIconAlt,
  MessageCircle as MessageCircleIconAlt,
  Share2 as Share2IconAlt,
  Download as DownloadIconAlt,
  Upload as UploadIconAlt,
  Copy as CopyIconAlt,
  Link as LinkIconAlt,
  ExternalLink as ExternalLinkIconAlt,
  Bookmark as BookmarkIconAlt,
  BookmarkCheck as BookmarkCheckIconAlt,
  BookmarkPlus as BookmarkPlusIconAlt,
  BookmarkMinus as BookmarkMinusIconAlt,
  BookmarkX as BookmarkXIconAlt,
  Archive as ArchiveIconAlt,
  ArchiveRestore as ArchiveRestoreIconAlt,
  Eye as EyeIconAlt,
  EyeOff as EyeOffIconAlt,
  Lock as LockIconAlt,
  Unlock as UnlockIconAlt,
  Settings as SettingsIconAlt,
  Filter as FilterIconAlt2,
  Search as SearchIconAlt2,
  Plus as PlusIconAlt2,
  Minus as MinusIconAlt2,
  X as XIconAlt,
  Check as CheckIconAlt,
  AlertCircle as AlertCircleIconAlt,
  AlertTriangle as AlertTriangleIconAlt,
  Info as InfoIconAlt,
  Lightbulb as LightbulbIconAlt,
  Heart as HeartIconAlt,
  Zap as ZapIconAlt,
  Users as UsersIconAlt2,
  Award as AwardIconAlt2,
  Calendar as CalendarIconAlt2,
  MessageCircle as MessageCircleIconAlt2,
  Share2 as Share2IconAlt2,
  Download as DownloadIconAlt2,
  Upload as UploadIconAlt2,
  Copy as CopyIconAlt2,
  Link as LinkIconAlt2,
  ExternalLink as ExternalLinkIconAlt2,
  Bookmark as BookmarkIconAlt2,
  BookmarkCheck as BookmarkCheckIconAlt2,
  BookmarkPlus as BookmarkPlusIconAlt2,
  BookmarkMinus as BookmarkMinusIconAlt2,
  BookmarkX as BookmarkXIconAlt2,
  Archive as ArchiveIconAlt2,
  ArchiveRestore as ArchiveRestoreIconAlt2,
  Eye as EyeIconAlt2,
  EyeOff as EyeOffIconAlt2,
  Lock as LockIconAlt2,
  Unlock as UnlockIconAlt2,
  Settings as SettingsIconAlt2,
  Filter as FilterIconAlt3,
  Search as SearchIconAlt3,
  Plus as PlusIconAlt3,
  Minus as MinusIconAlt3,
  X as XIconAlt2,
  Check as CheckIconAlt2,
  AlertCircle as AlertCircleIconAlt2,
  AlertTriangle as AlertTriangleIconAlt2,
  Info as InfoIconAlt2,
  Lightbulb as LightbulbIconAlt2,
  Heart as HeartIconAlt2,
  Zap as ZapIconAlt2,
  Users as UsersIconAlt3,
  Award as AwardIconAlt3,
  Calendar as CalendarIconAlt3,
  MessageCircle as MessageCircleIconAlt3,
  Share2 as Share2IconAlt3,
  Download as DownloadIconAlt3,
  Upload as UploadIconAlt3,
  Copy as CopyIconAlt3,
  Link as LinkIconAlt3,
  ExternalLink as ExternalLinkIconAlt3,
  Bookmark as BookmarkIconAlt3,
  BookmarkCheck as BookmarkCheckIconAlt3,
  BookmarkPlus as BookmarkPlusIconAlt3,
  BookmarkMinus as BookmarkMinusIconAlt3,
  BookmarkX as BookmarkXIconAlt3,
  Archive as ArchiveIconAlt3,
  ArchiveRestore as ArchiveRestoreIconAlt3,
  Eye as EyeIconAlt3,
  EyeOff as EyeOffIconAlt3,
  Lock as LockIconAlt3,
  Unlock as UnlockIconAlt3,
  Settings as SettingsIconAlt3,
  Filter as FilterIconAlt4,
  Search as SearchIconAlt4,
  Plus as PlusIconAlt4,
  Minus as MinusIconAlt4,
  X as XIconAlt3,
  Check as CheckIconAlt3,
  AlertCircle as AlertCircleIconAlt3,
  AlertTriangle as AlertTriangleIconAlt3,
  Info as InfoIconAlt3,
  Lightbulb as LightbulbIconAlt3,
  Heart as HeartIconAlt3,
  Zap as ZapIconAlt3,
  Users as UsersIconAlt4,
  Award as AwardIconAlt4,
  Calendar as CalendarIconAlt4,
  MessageCircle as MessageCircleIconAlt4,
  Share2 as Share2IconAlt4,
  Download as DownloadIconAlt4,
  Upload as UploadIconAlt4,
  Copy as CopyIconAlt4,
  Link as LinkIconAlt4,
  ExternalLink as ExternalLinkIconAlt4,
  Bookmark as BookmarkIconAlt4,
  BookmarkCheck as BookmarkCheckIconAlt4,
  BookmarkPlus as BookmarkPlusIconAlt4,
  BookmarkMinus as BookmarkMinusIconAlt4,
  BookmarkX as BookmarkXIconAlt4,
  Archive as ArchiveIconAlt4,
  ArchiveRestore as ArchiveRestoreIconAlt4,
  Eye as EyeIconAlt4,
  EyeOff as EyeOffIconAlt4,
  Lock as LockIconAlt4,
  Unlock as UnlockIconAlt4,
  Settings as SettingsIconAlt4,
  Filter as FilterIconAlt5,
  Search as SearchIconAlt5,
  Plus as PlusIconAlt5,
  Minus as MinusIconAlt5,
  X as XIconAlt4,
  Check as CheckIconAlt4,
  AlertCircle as AlertCircleIconAlt4,
  AlertTriangle as AlertTriangleIconAlt4,
  Info as InfoIconAlt4,
  Lightbulb as LightbulbIconAlt4,
  Heart as HeartIconAlt4,
  Zap as ZapIconAlt4,
  Users as UsersIconAlt5,
  Award as AwardIconAlt5,
  Calendar as CalendarIconAlt5,
  MessageCircle as MessageCircleIconAlt5,
  Share2 as Share2IconAlt5,
  Download as DownloadIconAlt5,
  Upload as UploadIconAlt5,
  Copy as CopyIconAlt5,
  Link as LinkIconAlt5,
  ExternalLink as ExternalLinkIconAlt5,
  Bookmark as BookmarkIconAlt5,
  BookmarkCheck as BookmarkCheckIconAlt5,
  BookmarkPlus as BookmarkPlusIconAlt5,
  BookmarkMinus as BookmarkMinusIconAlt5,
  BookmarkX as BookmarkXIconAlt5,
  Archive as ArchiveIconAlt5,
  ArchiveRestore as ArchiveRestoreIconAlt5,
  Eye as EyeIconAlt5,
  EyeOff as EyeOffIconAlt5,
  Lock as LockIconAlt5,
  Unlock as UnlockIconAlt5,
  Settings as SettingsIconAlt5,
  Filter as FilterIconAlt6,
  Search as SearchIconAlt6,
  Plus as PlusIconAlt6,
  Minus as MinusIconAlt6,
  X as XIconAlt5,
  Check as CheckIconAlt5,
  AlertCircle as AlertCircleIconAlt5,
  AlertTriangle as AlertTriangleIconAlt5,
  Info as InfoIconAlt5,
  Lightbulb as LightbulbIconAlt5,
  Heart as HeartIconAlt5,
  Zap as ZapIconAlt5,
  Users as UsersIconAlt6,
  Award as AwardIconAlt6,
  Calendar as CalendarIconAlt6,
  MessageCircle as MessageCircleIconAlt6,
  Share2 as Share2IconAlt6,
  Download as DownloadIconAlt6,
  Upload as UploadIconAlt6,
  Copy as CopyIconAlt6,
  Link as LinkIconAlt6,
  ExternalLink as ExternalLinkIconAlt6,
  Bookmark as BookmarkIconAlt6,
  BookmarkCheck as BookmarkCheckIconAlt6,
  BookmarkPlus as BookmarkPlusIconAlt6,
  BookmarkMinus as BookmarkMinusIconAlt6,
  BookmarkX as BookmarkXIconAlt6,
  Archive as ArchiveIconAlt6,
  ArchiveRestore as ArchiveRestoreIconAlt6,
  Eye as EyeIconAlt6,
  EyeOff as EyeOffIconAlt6,
  Lock as LockIconAlt6,
  Unlock as UnlockIconAlt6,
  Settings as SettingsIconAlt6,
  Filter as FilterIconAlt7,
  Search as SearchIconAlt7,
  Plus as PlusIconAlt7,
  Minus as MinusIconAlt7,
  X as XIconAlt6,
  Check as CheckIconAlt6,
  AlertCircle as AlertCircleIconAlt6,
  AlertTriangle as AlertTriangleIconAlt6,
  Info as InfoIconAlt6,
  Lightbulb as LightbulbIconAlt6,
  Heart as HeartIconAlt6,
  Zap as ZapIconAlt6,
  Users as UsersIconAlt7,
  Award as AwardIconAlt7,
  Calendar as CalendarIconAlt7,
  MessageCircle as MessageCircleIconAlt7,
  Share2 as Share2IconAlt7,
  Download as DownloadIconAlt7,
  Upload as UploadIconAlt7,
  Copy as CopyIconAlt7,
  Link as LinkIconAlt7,
  ExternalLink as ExternalLinkIconAlt7,
  Bookmark as BookmarkIconAlt7,
  BookmarkCheck as BookmarkCheckIconAlt7,
  BookmarkPlus as BookmarkPlusIconAlt7,
  BookmarkMinus as BookmarkMinusIconAlt7,
  BookmarkX as BookmarkXIconAlt7,
  Archive as ArchiveIconAlt7,
  ArchiveRestore as ArchiveRestoreIconAlt7,
  Eye as EyeIconAlt7,
  EyeOff as EyeOffIconAlt7,
  Lock as LockIconAlt7,
  Unlock as UnlockIconAlt7,
  Settings as SettingsIconAlt7,
  Filter as FilterIconAlt8,
  Search as SearchIconAlt8,
  Plus as PlusIconAlt8,
  Minus as MinusIconAlt8,
  X as XIconAlt7,
  Check as CheckIconAlt7,
  AlertCircle as AlertCircleIconAlt7,
  AlertTriangle as AlertTriangleIconAlt7,
  Info as InfoIconAlt7,
  Lightbulb as LightbulbIconAlt7,
  Heart as HeartIconAlt7,
  Zap as ZapIconAlt7,
  Users as UsersIconAlt8,
  Award as AwardIconAlt8,
  Calendar as CalendarIconAlt8,
  MessageCircle as MessageCircleIconAlt8,
  Share2 as Share2IconAlt8,
  Download as DownloadIconAlt8,
  Upload as UploadIconAlt8,
  Copy as CopyIconAlt8,
  Link as LinkIconAlt8,
  ExternalLink as ExternalLinkIconAlt8,
  Bookmark as BookmarkIconAlt8,
  BookmarkCheck as BookmarkCheckIconAlt8,
  BookmarkPlus as BookmarkPlusIconAlt8,
  BookmarkMinus as BookmarkMinusIconAlt8,
  BookmarkX as BookmarkXIconAlt8,
  Archive as ArchiveIconAlt8,
  ArchiveRestore as ArchiveRestoreIconAlt8,
  Eye as EyeIconAlt8,
  EyeOff as EyeOffIconAlt8,
  Lock as LockIconAlt8,
  Unlock as UnlockIconAlt8,
  Settings as SettingsIconAlt8,
  Filter as FilterIconAlt9,
  Search as SearchIconAlt9,
  Plus as PlusIconAlt9,
  Minus as MinusIconAlt9,
  X as XIconAlt8,
  Check as CheckIconAlt8,
  AlertCircle as AlertCircleIconAlt8,
  AlertTriangle as AlertTriangleIconAlt8,
  Info as InfoIconAlt8,
  Lightbulb as LightbulbIconAlt8,
  Heart as HeartIconAlt8,
  Zap as ZapIconAlt8,
  Users as UsersIconAlt9,
  Award as AwardIconAlt9,
  Calendar as CalendarIconAlt9,
  MessageCircle as MessageCircleIconAlt9,
  Share2 as Share2IconAlt9,
  Download as DownloadIconAlt9,
  Upload as UploadIconAlt9,
  Copy as CopyIconAlt9,
  Link as LinkIconAlt9,
  ExternalLink as ExternalLinkIconAlt9,
  Bookmark as BookmarkIconAlt9,
  BookmarkCheck as BookmarkCheckIconAlt9,
  BookmarkPlus as BookmarkPlusIconAlt9,
  BookmarkMinus as BookmarkMinusIconAlt9,
  BookmarkX as BookmarkXIconAlt9,
  Archive as ArchiveIconAlt9,
  ArchiveRestore as ArchiveRestoreIconAlt9,
  Eye as EyeIconAlt9,
  EyeOff as EyeOffIconAlt9,
  Lock as LockIconAlt9,
  Unlock as UnlockIconAlt9,
  Settings as SettingsIconAlt9,
  Filter as FilterIconAlt10,
  Search as SearchIconAlt10,
  Plus as PlusIconAlt10,
  Minus as MinusIconAlt10,
  X as XIconAlt9,
  Check as CheckIconAlt9,
  AlertCircle as AlertCircleIconAlt9,
  AlertTriangle as AlertTriangleIconAlt9,
  Info as InfoIconAlt9,
  Lightbulb as LightbulbIconAlt9,
  Heart as HeartIconAlt9,
  Zap as ZapIconAlt9,
  Users as UsersIconAlt10,
  Award as AwardIconAlt10,
  Calendar as CalendarIconAlt10,
  MessageCircle as MessageCircleIconAlt10,
  Share2 as Share2IconAlt10,
  Download as DownloadIconAlt10,
  Upload as UploadIconAlt10,
  Copy as CopyIconAlt10,
  Link as LinkIconAlt10,
  ExternalLink as ExternalLinkIconAlt10,
  Bookmark as BookmarkIconAlt10,
  BookmarkCheck as BookmarkCheckIconAlt10,
  BookmarkPlus as BookmarkPlusIconAlt10,
  BookmarkMinus as BookmarkMinusIconAlt10,
  BookmarkX as BookmarkXIconAlt10,
  Archive as ArchiveIconAlt10,
  ArchiveRestore as ArchiveRestoreIconAlt10,
  Eye as EyeIconAlt10,
  EyeOff as EyeOffIconAlt10,
  Lock as LockIconAlt10,
  Unlock as UnlockIconAlt10,
  Settings as SettingsIconAlt10,
  Filter as FilterIconAlt11,
  Search as SearchIconAlt11,
  Plus as PlusIconAlt11,
  Minus as MinusIconAlt11,
  X as XIconAlt10,
  Check as CheckIconAlt10,
  AlertCircle as AlertCircleIconAlt10,
  AlertTriangle as AlertTriangleIconAlt10,
  Info as InfoIconAlt10,
  Lightbulb as LightbulbIconAlt10,
  Heart as HeartIconAlt10,
  Zap as ZapIconAlt10,
  Users as UsersIconAlt11,
  Award as AwardIconAlt11,
  Calendar as CalendarIconAlt11,
  MessageCircle as MessageCircleIconAlt11,
  Share2 as Share2IconAlt11,
  Download as DownloadIconAlt11,
  Upload as UploadIconAlt11,
  Copy as CopyIconAlt11,
  Link as LinkIconAlt11,
  ExternalLink as ExternalLinkIconAlt11,
  Bookmark as BookmarkIconAlt11,
  BookmarkCheck as BookmarkCheckIconAlt11,
  BookmarkPlus as BookmarkPlusIconAlt11,
  BookmarkMinus as BookmarkMinusIconAlt11,
  BookmarkX as BookmarkXIconAlt11,
  Archive as ArchiveIconAlt11,
  ArchiveRestore as ArchiveRestoreIconAlt11,
  Eye as EyeIconAlt11,
  EyeOff as EyeOffIconAlt11,
  Lock as LockIconAlt11,
  Unlock as UnlockIconAlt11,
  Settings as SettingsIconAlt11,
  Filter as FilterIconAlt12,
  Search as SearchIconAlt12,
  Plus as PlusIconAlt12,
  Minus as MinusIconAlt12,
  X as XIconAlt11,
  Check as CheckIconAlt11,
  AlertCircle as AlertCircleIconAlt11,
  AlertTriangle as AlertTriangleIconAlt11,
  Info as InfoIconAlt11,
  Lightbulb as LightbulbIconAlt11,
  Heart as HeartIconAlt11,
  Zap as ZapIconAlt11,
  Users as UsersIconAlt12,
  Award as AwardIconAlt12,
  Calendar as CalendarIconAlt12,
  MessageCircle as MessageCircleIconAlt12,
  Share2 as Share2IconAlt12,
  Download as DownloadIconAlt12,
  Upload as UploadIconAlt12,
  Copy as CopyIconAlt12,
  Link as LinkIconAlt12,
  ExternalLink as ExternalLinkIconAlt12,
  Bookmark as BookmarkIconAlt12,
  BookmarkCheck as BookmarkCheckIconAlt12,
  BookmarkPlus as BookmarkPlusIconAlt12,
  BookmarkMinus as BookmarkMinusIconAlt12,
  BookmarkX as BookmarkXIconAlt12,
  Archive as ArchiveIconAlt12,
  ArchiveRestore as ArchiveRestoreIconAlt12,
  Eye as EyeIconAlt12,
  EyeOff as EyeOffIconAlt12,
  Lock as LockIconAlt12,
  Unlock as UnlockIconAlt12,
  Settings as SettingsIconAlt12,
  Filter as FilterIconAlt13,
  Search as SearchIconAlt13,
  Plus as PlusIconAlt13,
  Minus as MinusIconAlt13,
  X as XIconAlt12,
  Check as CheckIconAlt12,
  AlertCircle as AlertCircleIconAlt12,
  AlertTriangle as AlertTriangleIconAlt12,
  Info as InfoIconAlt12,
  Lightbulb as LightbulbIconAlt12,
  Heart as HeartIconAlt12,
  Zap as ZapIconAlt12,
  Users as UsersIconAlt13,
  Award as AwardIconAlt13,
  Calendar as CalendarIconAlt13,
  MessageCircle as MessageCircleIconAlt13,
  Share2 as Share2IconAlt13,
  Download as DownloadIconAlt13,
  Upload as UploadIconAlt13,
  Copy as CopyIconAlt13,
  Link as LinkIconAlt13,
  ExternalLink as ExternalLinkIconAlt13,
  Bookmark as BookmarkIconAlt13,
  BookmarkCheck as BookmarkCheckIconAlt13,
  BookmarkPlus as BookmarkPlusIconAlt13,
  BookmarkMinus as BookmarkMinusIconAlt13,
  BookmarkX as BookmarkXIconAlt13,
  Archive as ArchiveIconAlt13,
  ArchiveRestore as ArchiveRestoreIconAlt13,
  Eye as EyeIconAlt13,
  EyeOff as EyeOffIconAlt13,
  Lock as LockIconAlt13,
  Unlock as UnlockIconAlt13,
  Settings as SettingsIconAlt13,
  Filter as FilterIconAlt14,
  Search as SearchIconAlt14,
  Plus as PlusIconAlt14,
  Minus as MinusIconAlt14,
  X as XIconAlt13,
  Check as CheckIconAlt13,
  AlertCircle as AlertCircleIconAlt13,
  AlertTriangle as AlertTriangleIconAlt13,
  Info as InfoIconAlt13,
  Lightbulb as LightbulbIconAlt13,
  Heart as HeartIconAlt13,
  Zap as ZapIconAlt13,
  Users as UsersIconAlt14,
  Award as AwardIconAlt14,
  Calendar as CalendarIconAlt14,
  MessageCircle as MessageCircleIconAlt14,
  Share2 as Share2IconAlt14,
  Download as DownloadIconAlt14,
  Upload as UploadIconAlt14,
  Copy as CopyIconAlt14,
  Link as LinkIconAlt14,
  ExternalLink as ExternalLinkIconAlt14,
  Bookmark as BookmarkIconAlt14,
  BookmarkCheck as BookmarkCheckIconAlt14,
  BookmarkPlus as BookmarkPlusIconAlt14,
  BookmarkMinus as BookmarkMinusIconAlt14,
  BookmarkX as BookmarkXIconAlt14,
  Archive as ArchiveIconAlt14,
  ArchiveRestore as ArchiveRestoreIconAlt14,
  Eye as EyeIconAlt14,
  EyeOff as EyeOffIconAlt14,
  Lock as LockIconAlt14,
  Unlock as UnlockIconAlt14,
  Settings as SettingsIconAlt14,
  Filter as FilterIconAlt15,
  Search as SearchIconAlt15,
  Plus as PlusIconAlt15,
  Minus as MinusIconAlt15,
  X as XIconAlt14,
  Check as CheckIconAlt14,
  AlertCircle as AlertCircleIconAlt14,
  AlertTriangle as AlertTriangleIconAlt14,
  Info as InfoIconAlt14,
  Lightbulb as LightbulbIconAlt14,
  Heart as HeartIconAlt14,
  Zap as ZapIconAlt14,
  Users as UsersIconAlt15,
  Award as AwardIconAlt15,
  Calendar as CalendarIconAlt15,
  MessageCircle as MessageCircleIconAlt15,
  Share2 as Share2IconAlt15,
  Download as DownloadIconAlt15,
  Upload as UploadIconAlt15,
  Copy as CopyIconAlt15,
  Link as LinkIconAlt15,
  ExternalLink as ExternalLinkIconAlt15,
  Bookmark as BookmarkIconAlt15,
  BookmarkCheck as BookmarkCheckIconAlt15,
  BookmarkPlus as BookmarkPlusIconAlt15,
  BookmarkMinus as BookmarkMinusIconAlt15,
  BookmarkX as BookmarkXIconAlt15,
  Archive as ArchiveIconAlt15,
  ArchiveRestore as ArchiveRestoreIconAlt15,
  Eye as EyeIconAlt15,
  EyeOff as EyeOffIconAlt15,
  Lock as LockIconAlt15,
  Unlock as UnlockIconAlt15,
  Settings as SettingsIconAlt15,
  Filter as FilterIconAlt16,
  Search as SearchIconAlt16,
  Plus as PlusIconAlt16,
  Minus as MinusIconAlt16,
  X as XIconAlt15,
  Check as CheckIconAlt15,
  AlertCircle as AlertCircleIconAlt15,
  AlertTriangle as AlertTriangleIconAlt15,
  Info as InfoIconAlt15,
  Lightbulb as LightbulbIconAlt15,
  Heart as HeartIconAlt15,
  Zap as ZapIconAlt15,
  Users as UsersIconAlt16,
  Award as AwardIconAlt16,
  Calendar as CalendarIconAlt16,
  MessageCircle as MessageCircleIconAlt16,
  Share2 as Share2IconAlt16,
  Download as DownloadIconAlt16,
  Upload as UploadIconAlt16,
  Copy as CopyIconAlt16,
  Link as LinkIconAlt16,
  ExternalLink as ExternalLinkIconAlt16,
  Bookmark as BookmarkIconAlt16,
  BookmarkCheck as BookmarkCheckIconAlt16,
  BookmarkPlus as BookmarkPlusIconAlt16,
  BookmarkMinus as BookmarkMinusIconAlt16,
  BookmarkX as BookmarkXIconAlt16,
  Archive as ArchiveIconAlt16,
  ArchiveRestore as ArchiveRestoreIconAlt16,
  Eye as EyeIconAlt16,
  EyeOff as EyeOffIconAlt16,
  Lock as LockIconAlt16,
  Unlock as UnlockIconAlt16,
  Settings as SettingsIconAlt16,
  Filter as FilterIconAlt17,
  Search as SearchIconAlt17,
  Plus as PlusIconAlt17,
  Minus as MinusIconAlt17,
  X as XIconAlt16,
  Check as CheckIconAlt16,
  AlertCircle as AlertCircleIconAlt16,
  AlertTriangle as AlertTriangleIconAlt16,
  Info as InfoIconAlt16,
  Lightbulb as LightbulbIconAlt16,
  Heart as HeartIconAlt16,
  Zap as ZapIconAlt16,
  Users as UsersIconAlt17,
  Award as AwardIconAlt17,
  Calendar as CalendarIconAlt17,
  MessageCircle as MessageCircleIconAlt17,
  Share2 as Share2IconAlt17,
  Download as DownloadIconAlt17,
  Upload as UploadIconAlt17,
  Copy as CopyIconAlt17,
  Link as LinkIconAlt17,
  ExternalLink as ExternalLinkIconAlt17,
  Bookmark as BookmarkIconAlt17,
  BookmarkCheck as BookmarkCheckIconAlt17,
  BookmarkPlus as BookmarkPlusIconAlt17,
  BookmarkMinus as BookmarkMinusIconAlt17,
  BookmarkX as BookmarkXIconAlt17,
  Archive as ArchiveIconAlt17,
  ArchiveRestore as ArchiveRestoreIconAlt17,
  Eye as EyeIconAlt17,
  EyeOff as EyeOffIconAlt17,
  Lock as LockIconAlt17,
  Unlock as UnlockIconAlt17,
  Settings as SettingsIconAlt17,
  Filter as FilterIconAlt18,
  Search as SearchIconAlt18,
  Plus as PlusIconAlt18,
  Minus as MinusIconAlt18,
  X as XIconAlt17,
  Check as CheckIconAlt17,
  AlertCircle as AlertCircleIconAlt17,
  AlertTriangle as AlertTriangleIconAlt17,
  Info as InfoIconAlt17,
  Lightbulb as LightbulbIconAlt17,
  Heart as HeartIconAlt17,
  Zap as ZapIconAlt17,
  Users as UsersIconAlt18,
  Award as AwardIconAlt18,
  Calendar as CalendarIconAlt18,
  MessageCircle as MessageCircleIconAlt18,
  Share2 as Share2IconAlt18,
  Download as DownloadIconAlt18,
  Upload as UploadIconAlt18,
  Copy as CopyIconAlt18,
  Link as LinkIconAlt18,
  ExternalLink as ExternalLinkIconAlt18,
  Bookmark as BookmarkIconAlt18,
  BookmarkCheck as BookmarkCheckIconAlt18,
  BookmarkPlus as BookmarkPlusIconAlt18,
  BookmarkMinus as BookmarkMinusIconAlt18,
  BookmarkX as BookmarkXIconAlt18,
  Archive as ArchiveIconAlt18,
  ArchiveRestore as ArchiveRestoreIconAlt18,
  Eye as EyeIconAlt18,
  EyeOff as EyeOffIconAlt18,
  Lock as LockIconAlt18,
  Unlock as UnlockIconAlt18,
  Settings as SettingsIconAlt18,
  Filter as FilterIconAlt19,
  Search as SearchIconAlt19,
  Plus as PlusIconAlt19,
  Minus as MinusIconAlt19,
  X as XIconAlt18,
  Check as CheckIconAlt18,
  AlertCircle as AlertCircleIconAlt18,
  AlertTriangle as AlertTriangleIconAlt18,
  Info as InfoIconAlt18,
  Lightbulb as LightbulbIconAlt18,
  Heart as HeartIconAlt18,
  Zap as ZapIconAlt18,
  Users as UsersIconAlt19,
  Award as AwardIconAlt19,
  Calendar as CalendarIconAlt19,
  MessageCircle as MessageCircleIconAlt19,
  Share2 as Share2IconAlt19,
  Download as DownloadIconAlt19,
  Upload as UploadIconAlt19,
  Copy as CopyIconAlt19,
  Link as LinkIconAlt19,
  ExternalLink as ExternalLinkIconAlt19,
  Bookmark as BookmarkIconAlt19,
  BookmarkCheck as BookmarkCheckIconAlt19,
  BookmarkPlus as BookmarkPlusIconAlt19,
  BookmarkMinus as BookmarkMinusIconAlt19,
  BookmarkX as BookmarkXIconAlt19,
  Archive as ArchiveIconAlt19,
  ArchiveRestore as ArchiveRestoreIconAlt19,
  Eye as EyeIconAlt19,
  EyeOff as EyeOffIconAlt19,
  Lock as LockIconAlt19,
  Unlock as UnlockIconAlt19,
  Settings as SettingsIconAlt19,
  Filter as FilterIconAlt20,
  Search as SearchIconAlt20,
  Plus as PlusIconAlt20,
  Minus as MinusIconAlt20,
  X as XIconAlt19,
  Check as CheckIconAlt19,
  AlertCircle as AlertCircleIconAlt19,
  AlertTriangle as AlertTriangleIconAlt19,
  Info as InfoIconAlt19,
  Lightbulb as LightbulbIconAlt19,
  Heart as HeartIconAlt19,
  Zap as ZapIconAlt19,
  Users as UsersIconAlt20,
  Award as AwardIconAlt20,
  Calendar as CalendarIconAlt20,
  MessageCircle as MessageCircleIconAlt20,
  Share2 as Share2IconAlt20,
  Download as DownloadIconAlt20,
  Upload as UploadIconAlt20,
  Copy as CopyIconAlt20,
  Link as LinkIconAlt20,
  ExternalLink as ExternalLinkIconAlt20,
  Bookmark as BookmarkIconAlt20,
  BookmarkCheck as BookmarkCheckIconAlt20,
  BookmarkPlus as BookmarkPlusIconAlt20,
  BookmarkMinus as BookmarkMinusIconAlt20,
  BookmarkX as BookmarkXIconAlt20,
  Archive as ArchiveIconAlt20,
  ArchiveRestore as ArchiveRestoreIconAlt20,
  Eye as EyeIconAlt20,
  EyeOff as EyeOffIconAlt20,
  Lock as LockIconAlt20,
  Unlock as UnlockIconAlt20,
  Settings as SettingsIconAlt20
} from 'lucide-react';
import { KanbanColumn, UserActivity } from '@/types';
import { cn, getCategoryColor, getCategoryIcon, getDifficultyColor } from '@/lib/utils';
import ActivityCard from '@/components/activities/ActivityCard';

interface KanbanColumnProps {
  column: KanbanColumn;
  onActivityCreate: (activity: Partial<UserActivity>) => void;
  onActivityUpdate: (activityId: string, updates: Partial<UserActivity>) => void;
  onActivityDelete: (activityId: string) => void;
  showActions?: boolean;
  showStats?: boolean;
  compact?: boolean;
  className?: string;
}

const KanbanColumn: React.FC<KanbanColumnProps> = ({
  column,
  onActivityCreate,
  onActivityUpdate,
  onActivityDelete,
  showActions = true,
  showStats = true,
  compact = false,
  className
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);

  // ✅ Set up droppable area
  const { setNodeRef, isOver } = useDroppable({
    id: `column-${column.status}`,
    data: {
      type: 'column',
      status: column.status
    }
  });

  // ✅ Get column icon
  const getColumnIcon = useCallback(() => {
    const icons = {
      todo: Target,
      in_progress: Play,
      completed: CheckCircle,
      skipped: XCircle
    };
    return icons[column.status] || Target;
  }, [column.status]);

  // ✅ Get column color
  const getColumnColor = useCallback(() => {
    const colors = {
      todo: 'bg-gray-100 text-gray-800 border-gray-200',
      in_progress: 'bg-blue-100 text-blue-800 border-blue-200',
      completed: 'bg-green-100 text-green-800 border-green-200',
      skipped: 'bg-red-100 text-red-800 border-red-200'
    };
    return colors[column.status] || colors.todo;
  }, [column.status]);

  // ✅ Calculate column stats
  const columnStats = useMemo(() => {
    const totalPoints = column.activities.reduce((sum, activity) => sum + activity.pointsEarned, 0);
    const averageRating = column.activities
      .filter(activity => activity.rating)
      .reduce((sum, activity) => sum + (activity.rating || 0), 0) / 
      column.activities.filter(activity => activity.rating).length || 0;
    
    return {
      totalPoints,
      averageRating,
      activityCount: column.activities.length
    };
  }, [column.activities]);

  // ✅ Handle add activity
  const handleAddActivity = useCallback(() => {
    setShowAddForm(true);
  }, []);

  // ✅ Handle create activity
  const handleCreateActivity = useCallback((activity: Partial<UserActivity>) => {
    onActivityCreate({
      ...activity,
      status: column.status
    });
    setShowAddForm(false);
  }, [column.status, onActivityCreate]);

  if (compact) {
    return (
      <div className={cn("space-y-2", className)}>
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-900 text-sm">{column.name}</h3>
          <Badge className={getColumnColor()}>
            {column.activities.length}
          </Badge>
        </div>
        
        <div className="space-y-2">
          {column.activities.map((activity) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              onUpdate={onActivityUpdate}
              onDelete={onActivityDelete}
              compact={true}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={cn("space-y-4", className)}>
      {/* Column Header */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-lg">
              <div className={`w-8 h-8 rounded-lg ${getColumnColor()} flex items-center justify-center`}>
                {React.createElement(getColumnIcon(), { className: "w-4 h-4" })}
              </div>
              {column.name}
            </CardTitle>
            
            <div className="flex items-center gap-2">
              <Badge variant="outline">
                {column.activities.length}
              </Badge>
              {showActions && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleAddActivity}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
        
        {/* Column Stats */}
        {showStats && (
          <CardContent className="pt-0">
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-2 bg-gray-50 rounded-lg">
                <div className="text-sm font-semibold text-gray-900">{columnStats.activityCount}</div>
                <div className="text-xs text-gray-500">Activities</div>
              </div>
              <div className="p-2 bg-gray-50 rounded-lg">
                <div className="text-sm font-semibold text-gray-900">{columnStats.totalPoints}</div>
                <div className="text-xs text-gray-500">Points</div>
              </div>
              <div className="p-2 bg-gray-50 rounded-lg">
                <div className="text-sm font-semibold text-gray-900">
                  {columnStats.averageRating.toFixed(1)}
                </div>
                <div className="text-xs text-gray-500">Rating</div>
              </div>
            </div>
          </CardContent>
        )}
      </Card>

      {/* Droppable Area */}
      <div
        ref={setNodeRef}
        className={cn(
          "min-h-96 p-4 border-2 border-dashed border-gray-300 rounded-lg transition-colors",
          isOver && "border-blue-400 bg-blue-50",
          column.activities.length === 0 && "flex items-center justify-center"
        )}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <SortableContext
          items={column.activities.map(activity => activity.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-3">
            {column.activities.map((activity) => (
              <ActivityCard
                key={activity.id}
                activity={activity}
                onUpdate={onActivityUpdate}
                onDelete={onActivityDelete}
                showActions={showActions}
                showProgress={true}
              />
            ))}
          </div>
        </SortableContext>

        {/* Empty State */}
        {column.activities.length === 0 && (
          <div className="text-center py-8">
            <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              {React.createElement(getColumnIcon(), { className: "w-8 h-8 text-gray-400" })}
            </div>
            <p className="text-gray-500 mb-4">No activities in this column</p>
            {showActions && (
              <Button
                variant="outline"
                onClick={handleAddActivity}
                className="w-full"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Activity
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default KanbanColumn;
