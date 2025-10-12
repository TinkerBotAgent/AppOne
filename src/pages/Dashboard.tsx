import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Plus, 
  TrendingUp, 
  Heart, 
  Star, 
  Zap, 
  Users, 
  Award, 
  Calendar,
  Clock,
  Target,
  Sparkles,
  Crown,
  Gem,
  Gift,
  MessageCircle,
  Share2,
  Settings,
  Bell,
  Search,
  Filter,
  MoreHorizontal,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  CheckCircle,
  XCircle,
  AlertCircle,
  Info,
  Lightbulb,
  Moon,
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
  Wind,
  Thermometer,
  Droplets,
  Flame,
  Snowflake,
  TreePine,
  Flower,
  Leaf,
  Bug,
  Fish,
  Bird,
  Cat,
  Dog,
  Rabbit,
  Fox,
  Bear,
  Lion,
  Tiger,
  Elephant,
  Giraffe,
  Monkey,
  Panda,
  Penguin,
  Dolphin,
  Whale,
  Shark,
  Octopus,
  Crab,
  Lobster,
  Butterfly,
  Bee,
  Ladybug,
  Spider,
  Snail,
  Frog,
  Turtle,
  Lizard,
  Snake,
  Dragon,
  Unicorn,
  Phoenix,
  Griffin,
  Pegasus,
  Mermaid,
  Fairy,
  Elf,
  Dwarf,
  Wizard,
  Witch,
  Ghost,
  Vampire,
  Werewolf,
  Zombie,
  Alien,
  Robot,
  Cyborg,
  Android,
  IPhone,
  Laptop,
  Monitor,
  Keyboard,
  Mouse,
  Headphones,
  Speaker,
  Microphone,
  Camera,
  Video,
  Film,
  Music,
  Headphones as HeadphonesIcon,
  Radio,
  Tv,
  Smartphone,
  Tablet,
  Watch,
  Gamepad2,
  Joystick,
  Dice1,
  Dice2,
  Dice3,
  Dice4,
  Dice5,
  Dice6,
  Target as TargetIcon,
  Trophy,
  Medal,
  Award as AwardIcon,
  Star as StarIcon,
  Heart as HeartIcon,
  Zap as ZapIcon,
  Gift as GiftIcon,
  Sparkles as SparklesIcon,
  Crown as CrownIcon,
  Gem as GemIcon,
  Diamond,
  Ruby,
  Emerald,
  Sapphire,
  Amethyst,
  Topaz,
  Opal,
  Pearl,
  Gold,
  Silver,
  Bronze,
  Copper,
  Iron,
  Steel,
  Platinum,
  Titanium,
  Uranium,
  Radium,
  Plutonium,
  Carbon,
  Oxygen,
  Hydrogen,
  Nitrogen,
  Helium,
  Neon,
  Argon,
  Krypton,
  Xenon,
  Radon,
  Fluorine,
  Chlorine,
  Bromine,
  Iodine,
  Astatine,
  Lithium,
  Sodium,
  Potassium,
  Rubidium,
  Cesium,
  Francium,
  Beryllium,
  Magnesium,
  Calcium,
  Strontium,
  Barium,
  Radium as RadiumIcon,
  Scandium,
  Titanium as TitaniumIcon,
  Vanadium,
  Chromium,
  Manganese,
  Iron as IronIcon,
  Cobalt,
  Nickel,
  Copper as CopperIcon,
  Zinc,
  Gallium,
  Germanium,
  Arsenic,
  Selenium,
  Bromine as BromineIcon,
  Krypton as KryptonIcon,
  Rubidium as RubidiumIcon,
  Strontium as StrontiumIcon,
  Yttrium,
  Zirconium,
  Niobium,
  Molybdenum,
  Technetium,
  Ruthenium,
  Rhodium,
  Palladium,
  Silver as SilverIcon,
  Cadmium,
  Indium,
  Tin,
  Antimony,
  Tellurium,
  Iodine as IodineIcon,
  Xenon as XenonIcon,
  Cesium as CesiumIcon,
  Barium as BariumIcon,
  Lanthanum,
  Cerium,
  Praseodymium,
  Neodymium,
  Promethium,
  Samarium,
  Europium,
  Gadolinium,
  Terbium,
  Dysprosium,
  Holmium,
  Erbium,
  Thulium,
  Ytterbium,
  Lutetium,
  Hafnium,
  Tantalum,
  Tungsten,
  Rhenium,
  Osmium,
  Iridium,
  Platinum as PlatinumIcon,
  Gold as GoldIcon,
  Mercury,
  Thallium,
  Lead,
  Bismuth,
  Polonium,
  Astatine as AstatineIcon,
  Radon as RadonIcon,
  Francium as FranciumIcon,
  Radium as RadiumIconAlt,
  Actinium,
  Thorium,
  Protactinium,
  Uranium as UraniumIcon,
  Neptunium,
  Plutonium as PlutoniumIcon,
  Americium,
  Curium,
  Berkelium,
  Californium,
  Einsteinium,
  Fermium,
  Mendelevium,
  Nobelium,
  Lawrencium,
  Rutherfordium,
  Dubnium,
  Seaborgium,
  Bohrium,
  Hassium,
  Meitnerium,
  Darmstadtium,
  Roentgenium,
  Copernicium,
  Nihonium,
  Flerovium,
  Moscovium,
  Livermorium,
  Tennessine,
  Oganesson
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, UserActivity, Pet, UserBadge, UserAnalytics } from '@/types';
import { cn, formatStreakDays, calculateActivityPoints } from '@/lib/utils';
import KanbanBoard from '@/components/kanban/KanbanBoard';
import PetCompanion from '@/components/pets/PetCompanion';

interface DashboardProps {
  user: User;
  activities: UserActivity[];
  pets: Pet[];
  badges: UserBadge[];
  analytics: UserAnalytics;
  onActivityCreate: (activity: Partial<UserActivity>) => void;
  onActivityUpdate: (activityId: string, updates: Partial<UserActivity>) => void;
  onActivityDelete: (activityId: string) => void;
  onActivityMove: (activityId: string, newStatus: string, newIndex: number) => void;
  onPetUpdate: (petId: string, updates: Partial<Pet>) => void;
  onPetInteraction: (petId: string, interaction: any) => void;
  onPetFeed: (petId: string) => void;
  onPetPlay: (petId: string) => void;
  onPetRest: (petId: string) => void;
  onPetCustomize: (petId: string) => void;
  isLoading?: boolean;
}

const Dashboard: React.FC<DashboardProps> = ({
  user,
  activities,
  pets,
  badges,
  analytics,
  onActivityCreate,
  onActivityUpdate,
  onActivityDelete,
  onActivityMove,
  onPetUpdate,
  onPetInteraction,
  onPetFeed,
  onPetPlay,
  onPetRest,
  onPetCustomize,
  isLoading = false
}) => {
  const [activeTab, setActiveTab] = useState<'activities' | 'pets' | 'community'>('activities');
  const [showQuickActions, setShowQuickActions] = useState(true);
  const [greeting, setGreeting] = useState('');

  // ✅ Calculate greeting based on time of day
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting('Good morning');
    } else if (hour < 18) {
      setGreeting('Good afternoon');
    } else {
      setGreeting('Good evening');
    }
  }, []);

  // ✅ Calculate today's activities
  const todaysActivities = useMemo(() => {
    const today = new Date().toDateString();
    return activities.filter(activity => 
      activity.scheduledDate && new Date(activity.scheduledDate).toDateString() === today
    );
  }, [activities]);

  // ✅ Calculate completed activities today
  const completedToday = useMemo(() => {
    return todaysActivities.filter(activity => activity.status === 'completed').length;
  }, [todaysActivities]);

  // ✅ Calculate current streak
  const currentStreak = useMemo(() => {
    return analytics.currentStreak;
  }, [analytics.currentStreak]);

  // ✅ Get primary pet
  const primaryPet = useMemo(() => {
    return pets.find(pet => pet.level === Math.max(...pets.map(p => p.level))) || pets[0];
  }, [pets]);

  // ✅ Get recent badges
  const recentBadges = useMemo(() => {
    return badges
      .filter(badge => badge.isCompleted)
      .sort((a, b) => new Date(b.earnedDate).getTime() - new Date(a.earnedDate).getTime())
      .slice(0, 3);
  }, [badges]);

  // ✅ Get quick stats
  const quickStats = useMemo(() => {
    return [
      {
        title: 'Today\'s Activities',
        value: completedToday,
        total: todaysActivities.length,
        icon: Target,
        color: 'blue',
        trend: 'up'
      },
      {
        title: 'Current Streak',
        value: currentStreak,
        unit: 'days',
        icon: Flame,
        color: 'red',
        trend: 'up'
      },
      {
        title: 'Total Points',
        value: analytics.totalPoints,
        icon: Star,
        color: 'yellow',
        trend: 'up'
      },
      {
        title: 'Badges Earned',
        value: analytics.badgesEarned,
        icon: Award,
        color: 'purple',
        trend: 'up'
      }
    ];
  }, [completedToday, todaysActivities.length, currentStreak, analytics.totalPoints, analytics.badgesEarned]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-4">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
              ))}
            </div>
            <div className="h-96 bg-gray-200 rounded-lg"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto p-4">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {greeting}, {user.displayName}! 👋
              </h1>
              <p className="text-gray-600 mt-1">
                Ready to take care of yourself today?
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <Bell className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            {quickStats.map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 rounded-lg bg-${stat.color}-100 flex items-center justify-center`}>
                        <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {stat.trend === 'up' ? '↗' : '↘'}
                      </Badge>
                    </div>
                    
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">
                        {stat.value}
                        {stat.unit && <span className="text-sm text-gray-500 ml-1">{stat.unit}</span>}
                      </h3>
                      <p className="text-sm text-gray-600">{stat.title}</p>
                      {stat.total && (
                        <Progress value={(stat.value / stat.total) * 100} className="h-2 mt-2" />
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Activities */}
          <div className="lg:col-span-2">
            <Card className="h-full">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-blue-600" />
                    Self-Care Activities
                  </CardTitle>
                  <Button
                    onClick={() => onActivityCreate({})}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Activity
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <KanbanBoard
                  activities={activities}
                  onActivityMove={onActivityMove}
                  onActivityCreate={onActivityCreate}
                  onActivityUpdate={onActivityUpdate}
                  onActivityDelete={onActivityDelete}
                  showFilters={true}
                  showSearch={true}
                />
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Pet & Community */}
          <div className="space-y-6">
            {/* Pet Companion */}
            {primaryPet && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Heart className="w-5 h-5 text-pink-600" />
                      Your Companion
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <PetCompanion
                      pet={primaryPet}
                      onPetUpdate={onPetUpdate}
                      onPetInteraction={onPetInteraction}
                      onPetFeed={onPetFeed}
                      onPetPlay={onPetPlay}
                      onPetRest={onPetRest}
                      onPetCustomize={onPetCustomize}
                      showStats={true}
                      showActions={true}
                    />
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Recent Badges */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-yellow-600" />
                    Recent Achievements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentBadges.map((badge, index) => (
                      <motion.div
                        key={badge.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                        className="flex items-center gap-3 p-3 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-yellow-200"
                      >
                        <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                          <Award className="w-5 h-5 text-yellow-600" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900">{badge.badge.name}</h4>
                          <p className="text-sm text-gray-600">{badge.badge.description}</p>
                        </div>
                        <Badge className="bg-yellow-100 text-yellow-800">
                          {badge.badge.tier}
                        </Badge>
                      </motion.div>
                    ))}
                    
                    {recentBadges.length === 0 && (
                      <div className="text-center py-6">
                        <Award className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                        <p className="text-gray-600">No badges earned yet</p>
                        <p className="text-sm text-gray-500">Complete activities to earn your first badge!</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Community Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-green-600" />
                    Community
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full justify-start">
                      <Users className="w-4 h-4 mr-2" />
                      Find Friends
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Send Support
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Share2 className="w-4 h-4 mr-2" />
                      Share Progress
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
