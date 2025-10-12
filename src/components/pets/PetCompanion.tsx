import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Heart, 
  Star, 
  Zap, 
  Gift, 
  Sparkles, 
  Crown,
  Star as StarIcon,
  Heart as HeartIcon,
  Zap as ZapIcon,
  Brain,
  Users,
  Shield,
  TrendingUp,
  Award,
  Target,
  Calendar,
  Clock,
  Play,
  Pause,
  RotateCcw,
  Settings,
  Info,
  MessageCircle,
  Camera,
  Share2,
  Download,
  Upload,
  Edit3,
  Trash2,
  Plus,
  Minus,
  Check,
  X,
  AlertCircle,
  CheckCircle,
  XCircle,
  Info as InfoIcon,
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
  Camera as CameraIcon,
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
  Star as StarIconAlt,
  Heart as HeartIconAlt,
  Zap as ZapIconAlt,
  Gift as GiftIcon,
  Sparkles as SparklesIcon,
  Crown as CrownIcon,
  Gem,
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
import { Pet, PetType, PetMood, PetInteraction } from '@/types';
import { cn, calculatePetMood, getRarityColor } from '@/lib/utils';

interface PetCompanionProps {
  pet: Pet;
  onPetUpdate: (petId: string, updates: Partial<Pet>) => void;
  onPetInteraction: (petId: string, interaction: Omit<PetInteraction, 'id' | 'petId' | 'timestamp'>) => void;
  onPetFeed: (petId: string) => void;
  onPetPlay: (petId: string) => void;
  onPetRest: (petId: string) => void;
  onPetCustomize: (petId: string) => void;
  showStats?: boolean;
  showActions?: boolean;
  compact?: boolean;
  variant?: 'default' | 'compact' | 'detailed' | 'minimal';
  className?: string;
}

const PetCompanion: React.FC<PetCompanionProps> = ({
  pet,
  onPetUpdate,
  onPetInteraction,
  onPetFeed,
  onPetPlay,
  onPetRest,
  onPetCustomize,
  showStats = true,
  showActions = true,
  compact = false,
  variant = 'default',
  className
}) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [currentMood, setCurrentMood] = useState<PetMood>('happy');
  const [showInteraction, setShowInteraction] = useState(false);
  const [interactionMessage, setInteractionMessage] = useState('');

  // ✅ Calculate pet mood based on stats
  const petMood = useMemo(() => {
    return calculatePetMood(pet.happiness, pet.hunger, pet.energy);
  }, [pet.happiness, pet.hunger, pet.energy]);

  // ✅ Get pet mood emoji
  const getMoodEmoji = useCallback((mood: PetMood) => {
    const moodEmojis = {
      happy: '😊',
      excited: '🤩',
      calm: '😌',
      sleepy: '😴',
      hungry: '🤤',
      sad: '😢',
      playful: '😄'
    };
    return moodEmojis[mood] || '😊';
  }, []);

  // ✅ Get pet type emoji
  const getPetTypeEmoji = useCallback((species: string) => {
    const typeEmojis: Record<string, string> = {
      dragon: '🐉',
      unicorn: '🦄',
      phoenix: '🔥',
      griffin: '🦅',
      pegasus: '🐴',
      mermaid: '🧜‍♀️',
      fairy: '🧚‍♀️',
      elf: '🧝‍♀️',
      dwarf: '🧙‍♂️',
      wizard: '🧙‍♂️',
      witch: '🧙‍♀️',
      ghost: '👻',
      vampire: '🧛‍♂️',
      werewolf: '🐺',
      zombie: '🧟‍♂️',
      alien: '👽',
      robot: '🤖',
      cyborg: '🤖',
      android: '🤖',
      cat: '🐱',
      dog: '🐕',
      rabbit: '🐰',
      fox: '🦊',
      bear: '🐻',
      lion: '🦁',
      tiger: '🐅',
      elephant: '🐘',
      giraffe: '🦒',
      monkey: '🐵',
      panda: '🐼',
      penguin: '🐧',
      dolphin: '🐬',
      whale: '🐋',
      shark: '🦈',
      octopus: '🐙',
      crab: '🦀',
      lobster: '🦞',
      butterfly: '🦋',
      bee: '🐝',
      ladybug: '🐞',
      spider: '🕷️',
      snail: '🐌',
      frog: '🐸',
      turtle: '🐢',
      lizard: '🦎',
      snake: '🐍',
      bird: '🐦',
      fish: '🐟'
    };
    return typeEmojis[species.toLowerCase()] || '🐾';
  }, []);

  // ✅ Handle pet interaction
  const handleInteraction = useCallback(async (type: PetInteraction['type']) => {
    setIsAnimating(true);
    
    const messages = {
      encouragement: ['You can do it!', 'I believe in you!', 'Keep going!', 'You\'re amazing!'],
      celebration: ['Congratulations!', 'Well done!', 'Fantastic!', 'You did it!'],
      reminder: ['Don\'t forget to take care of yourself!', 'Time for self-care!', 'You deserve a break!'],
      growth: ['You\'re growing so much!', 'Look how far you\'ve come!', 'You\'re evolving!'],
      evolution: ['You\'ve evolved!', 'New level unlocked!', 'You\'re transforming!']
    };

    const message = messages[type][Math.floor(Math.random() * messages[type].length)];
    setInteractionMessage(message);
    setShowInteraction(true);

    // Trigger interaction
    onPetInteraction(pet.id, { type, message });

    // Hide interaction after 3 seconds
    setTimeout(() => {
      setShowInteraction(false);
      setIsAnimating(false);
    }, 3000);
  }, [pet.id, onPetInteraction]);

  // ✅ Handle pet actions
  const handleFeed = useCallback(() => {
    onPetFeed(pet.id);
    handleInteraction('encouragement');
  }, [pet.id, onPetFeed, handleInteraction]);

  const handlePlay = useCallback(() => {
    onPetPlay(pet.id);
    handleInteraction('celebration');
  }, [pet.id, onPetPlay, handleInteraction]);

  const handleRest = useCallback(() => {
    onPetRest(pet.id);
    handleInteraction('reminder');
  }, [pet.id, onPetRest, handleInteraction]);

  // ✅ Auto-interactions based on pet state
  useEffect(() => {
    if (pet.happiness < 30) {
      handleInteraction('encouragement');
    } else if (pet.happiness > 80) {
      handleInteraction('celebration');
    }
  }, [pet.happiness, handleInteraction]);

  if (compact) {
    return (
      <Card className={cn("p-4", className)}>
        <div className="flex items-center gap-3">
          <div className="relative">
            <motion.div
              className="text-4xl"
              animate={isAnimating ? { scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] } : {}}
              transition={{ duration: 0.5 }}
            >
              {getPetTypeEmoji(pet.species)}
            </motion.div>
            {showInteraction && (
              <motion.div
                className="absolute -top-2 -right-2 text-2xl"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
              >
                {getMoodEmoji(currentMood)}
              </motion.div>
            )}
          </div>
          
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900">{pet.name}</h3>
            <p className="text-sm text-gray-600">Level {pet.level} • {pet.species}</p>
            <div className="flex items-center gap-2 mt-1">
              <Badge className={getRarityColor(pet.type.rarity)}>
                {pet.type.rarity}
              </Badge>
              <span className="text-xs text-gray-500">{getMoodEmoji(currentMood)}</span>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  if (variant === 'minimal') {
    return (
      <div className={cn("flex items-center gap-2", className)}>
        <motion.div
          className="text-2xl"
          animate={isAnimating ? { scale: [1, 1.1, 1] } : {}}
          transition={{ duration: 0.3 }}
        >
          {getPetTypeEmoji(pet.species)}
        </motion.div>
        <span className="font-medium text-gray-900">{pet.name}</span>
        <Badge variant="outline" className="text-xs">
          Lv.{pet.level}
        </Badge>
      </div>
    );
  }

  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardContent className="p-6">
        {/* Pet Display */}
        <div className="text-center mb-6">
          <div className="relative inline-block">
            <motion.div
              className="text-8xl mb-2"
              animate={isAnimating ? { 
                scale: [1, 1.1, 1], 
                rotate: [0, 5, -5, 0],
                y: [0, -5, 0]
              } : {}}
              transition={{ duration: 0.6 }}
            >
              {getPetTypeEmoji(pet.species)}
            </motion.div>
            
            {/* Interaction Message */}
            <AnimatePresence>
              {showInteraction && (
                <motion.div
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-white border border-gray-200 rounded-lg px-3 py-2 shadow-lg z-10"
                  initial={{ opacity: 0, y: 10, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-sm font-medium text-gray-900">{interactionMessage}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-1">{pet.name}</h2>
          <p className="text-gray-600 mb-2">{pet.species} • Level {pet.level}</p>
          <Badge className={getRarityColor(pet.type.rarity)}>
            {pet.type.rarity}
          </Badge>
        </div>

        {/* Pet Stats */}
        {showStats && (
          <div className="space-y-4 mb-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Heart className="w-4 h-4 text-red-500" />
                  <span className="text-sm font-medium">Happiness</span>
                </div>
                <Progress value={pet.happiness} className="h-2" />
                <span className="text-xs text-gray-500">{pet.happiness}%</span>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Zap className="w-4 h-4 text-yellow-500" />
                  <span className="text-sm font-medium">Energy</span>
                </div>
                <Progress value={pet.energy} className="h-2" />
                <span className="text-xs text-gray-500">{pet.energy}%</span>
              </div>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Star className="w-4 h-4 text-blue-500" />
                <span className="text-sm font-medium">Experience</span>
              </div>
              <Progress value={(pet.experience / 1000) * 100} className="h-2" />
              <span className="text-xs text-gray-500">{pet.experience}/1000 XP</span>
            </div>
          </div>
        )}

        {/* Pet Actions */}
        {showActions && (
          <div className="grid grid-cols-3 gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleFeed}
              className="flex items-center gap-1"
            >
              <Gift className="w-4 h-4" />
              Feed
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={handlePlay}
              className="flex items-center gap-1"
            >
              <Play className="w-4 h-4" />
              Play
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={handleRest}
              className="flex items-center gap-1"
            >
              <Moon className="w-4 h-4" />
              Rest
            </Button>
          </div>
        )}

        {/* Pet Mood */}
        <div className="text-center mt-4">
          <p className="text-sm text-gray-600">
            Mood: {getMoodEmoji(currentMood)} {currentMood.charAt(0).toUpperCase() + currentMood.slice(1)}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default PetCompanion;
