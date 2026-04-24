import React, { useState, useEffect, useMemo } from 'react';
import { 
  Calendar, 
  ShoppingCart, 
  ChefHat, 
  Edit2, 
  Plus, 
  X, 
  Check, 
  Share2,
  ChevronRight,
  Clock,
  Utensils,
  Trophy,
  BarChart,
  ListChecks,
  MessageSquare,
  Flame,
  CheckCircle2,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Meal {
  title: string;
  ingredients: string[];
  quantities?: string[];
  image?: string;
  estimatedTime?: string;
  difficulty?: 'Fácil' | 'Media' | 'Avanzada';
  isDone?: boolean;
  notes?: string;
}

interface DayData {
  breakfast: Meal;
  brunch: Meal;
  lunch: Meal;
  snack: Meal;
  dinner: Meal;
  isFree?: boolean;
}

interface WeeklyMenu {
  [key: string]: DayData;
}

const DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

const DEFAULT_MENU: WeeklyMenu = {
  'Lunes': { 
    breakfast: {
      title: 'Avena con fresas y nueces',
      ingredients: ['Avena', 'Fresas', 'Nueces', 'Leche de almendras'],
      quantities: ['50g', '5 uds', '4 uds', '200ml'],
      image: 'https://images.unsplash.com/photo-1517673132405-a50616174fd5?auto=format&fit=crop&q=80&w=800',
      estimatedTime: '10 min',
      difficulty: 'Fácil'
    },
    brunch: {
      title: 'Yogur griego con miel y kiwi',
      ingredients: ['Yogur griego', 'Miel', 'Kiwi'],
      quantities: ['125g', '1 cda', '1 ud'],
      image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=800',
      estimatedTime: '5 min',
      difficulty: 'Fácil'
    },
    lunch: { 
      title: 'Pasta al dente con sofrito de tomate y cebolla morada', 
      ingredients: ['Pasta integral', 'Tomate natural', 'Cebolla morada', 'Albahaca fresca', 'Diente de ajo'], 
      quantities: ['200g', '3 uds', '1 ud', '6 hojas', '1 ud'],
      image: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&q=80&w=800',
      estimatedTime: '20 min',
      difficulty: 'Fácil',
      notes: 'Hervir la pasta con mucha sal. El secreto está en el sofrito lento de la cebolla morada.'
    }, 
    snack: {
      title: 'Manzana con mantequilla de cacahuete',
      ingredients: ['Manzana', 'Mantequilla de cacahuete'],
      quantities: ['1 ud', '1 cda'],
      image: 'https://images.unsplash.com/photo-1576673445229-234237f37f3c?auto=format&fit=crop&q=80&w=800',
      estimatedTime: '5 min',
      difficulty: 'Fácil'
    },
    dinner: { 
      title: 'Ensalada Mixta con Pimiento y Atún', 
      ingredients: ['Lechuga romana', 'Tomate cherry', 'Pimiento verde', 'Atún al natural', 'Olivas negras'], 
      quantities: ['1 pack', '10 uds', '1 ud', '1 lata', '1 puñado'],
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800',
      estimatedTime: '10 min',
      difficulty: 'Fácil'
    } 
  },
  'Martes': { 
    breakfast: {
      title: 'Tostada de aguacate y huevo poché',
      ingredients: ['Pan integral', 'Aguacate', 'Huevo', 'Semillas de sésamo'],
      quantities: ['1 rebanada', '0.5 ud', '1 ud', '1 pizca'],
      image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=800',
      estimatedTime: '12 min',
      difficulty: 'Fácil'
    },
    brunch: {
      title: 'Puñado de almendras y una mandarina',
      ingredients: ['Almendras crudas', 'Mandarina'],
      quantities: ['10 uds', '1 ud'],
      image: 'https://images.unsplash.com/photo-1508061253366-f7da158b6d96?auto=format&fit=crop&q=80&w=800',
      estimatedTime: '2 min',
      difficulty: 'Fácil'
    },
    lunch: { 
      title: 'Pollo al limón con brócoli y patatas baby', 
      ingredients: ['Pechuga de pollo', 'Patatas baby', 'Brócoli fresco', 'Limón', 'Ajo'], 
      quantities: ['2 pechugas', '6 uds', '1 cabeza', '1 ud', '2 dientes'],
      image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&q=80&w=800',
      estimatedTime: '45 min',
      difficulty: 'Media',
      notes: 'Hornear las patatas primero y añadir el brócoli los últimos 15 minutos para que no se queme.'
    }, 
    snack: {
      title: 'Batido de proteínas con plátano',
      ingredients: ['Proteína en polvo', 'Plátano', 'Agua'],
      quantities: ['1 scoop', '1 ud', '300ml'],
      image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&q=80&w=800',
      estimatedTime: '5 min',
      difficulty: 'Fácil'
    },
    dinner: { 
      title: 'Tortilla de espinacas frescas y ajo tierno', 
      ingredients: ['Huevos XL', 'Espinacas frescas', 'Ajos tiernos'], 
      quantities: ['3 uds', '250g', '3 uds'],
      image: 'https://images.unsplash.com/photo-1510693395971-da0865af94f2?auto=format&fit=crop&q=80&w=800',
      estimatedTime: '15 min',
      difficulty: 'Fácil'
    } 
  },
  'Miércoles': { 
    breakfast: {
      title: 'Tortitas de avena y plátano',
      ingredients: ['Avena', 'Plátano', 'Huevo', 'Canela'],
      quantities: ['40g', '1 ud', '1 ud', '1 pizca'],
      image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&q=80&w=800',
      estimatedTime: '15 min',
      difficulty: 'Fácil'
    },
    brunch: {
      title: 'Queso fresco con nueces',
      ingredients: ['Queso fresco', 'Nueces'],
      quantities: ['100g', '3 uds'],
      image: 'https://images.unsplash.com/photo-1559181567-c3190cb9959b?auto=format&fit=crop&q=80&w=800',
      estimatedTime: '3 min',
      difficulty: 'Fácil'
    },
    lunch: { 
      title: 'Lentejas con zanahoria, puerro y pimiento', 
      ingredients: ['Lentejas pardina', 'Puerro', 'Zanahoria', 'Pimiento verde', 'Chorizo ahumado', 'Laurel'], 
      quantities: ['250g', '1 ud', '2 uds', '1 ud', '1 ud', '2 hojas'],
      image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=800',
      estimatedTime: '55 min',
      difficulty: 'Media',
      notes: 'Lavar bien las lentejas. El puerro le da una suavidad increíble al caldo.'
    }, 
    snack: {
      title: 'Hummus con palitos de zanahoria',
      ingredients: ['Hummus', 'Zanahoria'],
      quantities: ['2 cdas', '2 uds'],
      image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?auto=format&fit=crop&q=80&w=800',
      estimatedTime: '5 min',
      difficulty: 'Fácil'
    },
    dinner: { 
      title: 'Sándwich integral con canónigos y pavo', 
      ingredients: ['Pan de espelta integral', 'Pechuga de pavo', 'Queso tierno', 'Canónigos frescos'], 
      quantities: ['2 rebanadas', '3 lonchas', '2 trozos', '1 puñado'],
      image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=800',
      estimatedTime: '5 min',
      difficulty: 'Fácil'
    } 
  },
  'Jueves': { 
    breakfast: {
      title: 'Smoothie de espinacas, piña y chía',
      ingredients: ['Espinacas baby', 'Piña natural', 'Semillas de chía', 'Agua de coco'],
      quantities: ['1 puñado', '2 rodajas', '1 cda', '250ml'],
      image: 'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&q=80&w=800',
      estimatedTime: '7 min',
      difficulty: 'Fácil'
    },
    brunch: {
      title: 'Huevo duro con sal de apio',
      ingredients: ['Huevo', 'Sal de apio'],
      quantities: ['1 ud', '1 pizca'],
      image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=800',
      estimatedTime: '10 min',
      difficulty: 'Fácil'
    },
    lunch: { 
      title: 'Arroz con calabacín, judías verdes y pimiento rojo', 
      ingredients: ['Arroz bomba', 'Calabacín mediano', 'Judías verdes planas', 'Pimiento rojo', 'Azafrán'], 
      quantities: ['160g', '1 ud', '150g', '1 ud', '1 gramo'],
      image: 'https://images.unsplash.com/photo-1512058560550-42749359a767?auto=format&fit=crop&q=80&w=800',
      estimatedTime: '30 min',
      difficulty: 'Media',
      notes: 'Hacer un buen sofrito con el pimiento rojo y el calabacín antes de añadir el arroz.'
    }, 
    snack: {
      title: 'Yogur con arándanos',
      ingredients: ['Yogur natural', 'Arándanos frescos'],
      quantities: ['125g', '1 puñado'],
      image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=800',
      estimatedTime: '2 min',
      difficulty: 'Fácil'
    },
    dinner: { 
      title: 'Crema de calabaza y cebolla dulce', 
      ingredients: ['Calabaza cacahuete', 'Cebolla dulce', 'Zanahoria', 'Aceite de oliva'], 
      quantities: ['600g', '1 ud', '2 uds', '2 cdas'],
      image: 'https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?auto=format&fit=crop&q=80&w=800',
      estimatedTime: '40 min',
      difficulty: 'Media'
    } 
  },
  'Viernes': { 
    breakfast: {
      title: 'Pudding de chía con bayas goji',
      ingredients: ['Semillas de chía', 'Leche de coco', 'Bayas goji'],
      quantities: ['3 cdas', '150ml', '1 cda'],
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800',
      estimatedTime: '5 min (+reposo)',
      difficulty: 'Fácil'
    },
    brunch: {
      title: 'Biscotes de centeno con queso crema',
      ingredients: ['Biscotes de centeno', 'Queso crema light'],
      quantities: ['2 uds', '20g'],
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800',
      estimatedTime: '2 min',
      difficulty: 'Fácil'
    },
    lunch: { 
      title: 'Salmón con espárragos trigueros y naranja', 
      ingredients: ['Lomo de salmón', 'Espárragos trigueros', 'Zumo de naranja', 'Diente de ajo'], 
      quantities: ['2 uds', '1 manojo', '0.5 ud', '1 ud'],
      image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=800',
      estimatedTime: '20 min',
      difficulty: 'Media',
      notes: 'Marcar el salmón por la piel para que quede crujiente.'
    }, 
    snack: {
      title: 'Edamame con sal mandon',
      ingredients: ['Edamame en vaina', 'Sal mandon'],
      quantities: ['150g', '1 pizca'],
      image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?auto=format&fit=crop&q=80&w=800',
      estimatedTime: '5 min',
      difficulty: 'Fácil'
    },
    dinner: { 
      title: 'Pizza de mozzarella, albahaca y tomates cherry', 
      ingredients: ['Masa de pizza artesana', 'Mozzarella fresca', 'Tomates cherry', 'Albahaca fresca'], 
      quantities: ['1 ud', '1 bola', '12 uds', '1 rama'],
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800',
      estimatedTime: '15 min',
      difficulty: 'Media'
    } 
  },
  'Sábado': { 
    breakfast: {
      title: 'Huevos revueltos con champiñones',
      ingredients: ['Huevos', 'Champiñones laminados', 'Perejil'],
      quantities: ['2 uds', '100g', '1 pizca'],
      image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=800',
      estimatedTime: '10 min',
      difficulty: 'Fácil'
    },
    brunch: {
      title: 'Taza de caldo de verduras',
      ingredients: ['Caldo de verduras natural'],
      quantities: ['250ml'],
      image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=800',
      estimatedTime: '2 min',
      difficulty: 'Fácil'
    },
    lunch: { 
      title: 'Hamburguesa con rúcula y cebolla caramelizada', 
      ingredients: ['Pan brioche', 'Carne de ternera', 'Cebolla blanca madura', 'Rúcula fresca', 'Tomate rosa'], 
      quantities: ['1 ud', '200g', '1 ud', '1 puñado', '2 rodajas'],
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800',
      estimatedTime: '20 min',
      difficulty: 'Fácil'
    }, 
    snack: {
      title: 'Aceitunas y un poco de queso manchego',
      ingredients: ['Aceitunas aliñadas', 'Queso manchego'],
      quantities: ['10 uds', '30g'],
      image: 'https://images.unsplash.com/photo-1559181567-c3190cb9959b?auto=format&fit=crop&q=80&w=800',
      estimatedTime: '2 min',
      difficulty: 'Fácil'
    },
    dinner: { 
      title: 'Tacos de pollo con cilantro y cebolla blanca', 
      ingredients: ['Tortillas de maíz', 'Pechuga troceada', 'Cebolla blanca picada', 'Cilantro fresco', 'Lima'], 
      quantities: ['4 uds', '200g', '0.5 ud', '1 manojo', '1 ud'],
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800',
      estimatedTime: '25 min',
      difficulty: 'Media'
    } 
  },
  'Domingo': { 
    breakfast: { title: 'Libre', ingredients: [] },
    brunch: { title: 'Libre', ingredients: [] },
    lunch: { title: 'Libre', ingredients: [] }, 
    snack: { title: 'Libre', ingredients: [] },
    dinner: { title: 'Libre', ingredients: [] }, 
    isFree: true 
  },
};

type MealType = 'breakfast' | 'brunch' | 'lunch' | 'snack' | 'dinner';

export default function App() {
  const [activeTab, setActiveTab] = useState<'today' | 'week' | 'shopping'>('today');
  const [menu, setMenu] = useState<WeeklyMenu>(DEFAULT_MENU);
  const [lastGenerated, setLastGenerated] = useState<string | null>(null);
  const [editingDay, setEditingDay] = useState<{ day: string; mealType: MealType } | null>(null);
  const [selectedMeal, setSelectedMeal] = useState<{ day: string; mealType: MealType } | null>(null);
  const [editValue, setEditValue] = useState<{ 
    title: string; 
    ingredients: string; 
    image: string;
    quantities: string;
    time: string;
    difficulty: 'Fácil' | 'Media' | 'Avanzada';
    notes: string;
  }>({ 
    title: '', 
    ingredients: '', 
    image: '',
    quantities: '',
    time: '',
    difficulty: 'Fácil',
    notes: ''
  });
  const [showShareToast, setShowShareToast] = useState(false);

  // Persistence
  useEffect(() => {
    const savedMenu = localStorage.getItem('meal-menu-v2');
    const savedDate = localStorage.getItem('meal-last-gen');
    
    if (savedMenu) {
      try {
        setMenu(JSON.parse(savedMenu));
      } catch (e) {
        console.error('Error loading menu', e);
      }
    }
    
    if (savedDate) {
      setLastGenerated(savedDate);
    }

    // Check for sharing data in URL
    const params = new URLSearchParams(window.location.search);
    const sharedData = params.get('data');
    if (sharedData) {
      try {
        const decoded = JSON.parse(atob(sharedData));
        setMenu(decoded);
        // Clean URL after loading
        window.history.replaceState({}, '', window.location.pathname);
      } catch (e) {
        console.error('Error decoding shared data', e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('meal-menu-v2', JSON.stringify(menu));
    if (lastGenerated) {
      localStorage.setItem('meal-last-gen', lastGenerated);
    }
  }, [menu, lastGenerated]);

  const currentDayName = useMemo(() => {
    const d = new Date();
    const dayIndex = (d.getDay() + 6) % 7; // Convert Sun-Sat to Mon-Sun
    return DAYS[dayIndex];
  }, []);

  const shoppingList = useMemo(() => {
    const ingredients = new Set<string>();
    Object.values(menu).forEach((day: DayData) => {
      ['breakfast', 'brunch', 'lunch', 'snack', 'dinner'].forEach((mealType) => {
        day[mealType as MealType].ingredients.forEach(i => ingredients.add(i.trim()));
      });
    });
    return Array.from(ingredients).filter(i => i.length > 0).sort();
  }, [menu]);

  const handleEdit = (day: string, mealType: MealType) => {
    setEditingDay({ day, mealType });
    const meal = menu[day][mealType];
    setEditValue({
      title: meal.title,
      ingredients: meal.ingredients.join(', '),
      image: meal.image || '',
      quantities: meal.quantities?.join(', ') || '',
      time: meal.estimatedTime || '',
      difficulty: meal.difficulty || 'Fácil',
      notes: meal.notes || ''
    });
  };

  const saveEdit = () => {
    if (!editingDay) return;
    const { day, mealType } = editingDay;
    const newMenu = { ...menu };
    newMenu[day][mealType] = {
      ...newMenu[day][mealType],
      title: editValue.title,
      ingredients: editValue.ingredients.split(',').map(i => i.trim()).filter(i => i.length > 0),
      image: editValue.image,
      quantities: editValue.quantities.split(',').map(i => i.trim()).filter(i => i.length > 0),
      estimatedTime: editValue.time,
      difficulty: editValue.difficulty,
      notes: editValue.notes
    };
    setMenu(newMenu);
    setEditingDay(null);
  };

  const getSubstitutions = (title: string) => {
    const lowers = title.toLowerCase();
    const subs: { label: string; to: string }[] = [];
    if (lowers.includes('pollo')) subs.push({ label: 'Pavo', to: title.replace(/pollo/gi, 'Pavo') });
    if (lowers.includes('lentejas')) subs.push({ label: 'Garbanzos', to: title.replace(/lentejas/gi, 'Garbanzos') });
    if (lowers.includes('calabacín')) subs.push({ label: 'Brócoli', to: title.replace(/calabacín/gi, 'Brócoli') });
    return subs;
  };

  const hasDuplicate = (title: string, currentDay: string) => {
    if (!title || title.length < 3) return false;
    return DAYS.some(d => 
      d !== currentDay && 
      (['breakfast', 'brunch', 'lunch', 'snack', 'dinner'] as MealType[]).some(mealType => 
        menu[d][mealType].title.toLowerCase() === title.toLowerCase()
      )
    );
  };

  const toggleMealDone = (day: string, mealType: MealType) => {
    const newMenu = { ...menu };
    newMenu[day][mealType].isDone = !newMenu[day][mealType].isDone;
    setMenu(newMenu);
  };

  const shareMenu = () => {
    const encoded = btoa(JSON.stringify(menu));
    const shareUrl = `${window.location.origin}${window.location.pathname}?data=${encoded}`;
    navigator.clipboard.writeText(shareUrl);
    setShowShareToast(true);
    setTimeout(() => setShowShareToast(false), 2000);
  };

  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());
  const [extraItems, setExtraItems] = useState<string[]>([]);
  const [newItem, setNewItem] = useState('');

  const toggleItem = (item: string) => {
    const newChecked = new Set(checkedItems);
    if (newChecked.has(item)) {
      newChecked.delete(item);
    } else {
      newChecked.add(item);
    }
    setCheckedItems(newChecked);
  };

  const addExtraItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.trim()) return;
    setExtraItems([...extraItems, newItem.trim()]);
    setNewItem('');
  };

  const removeExtraItem = (item: string) => {
    setExtraItems(extraItems.filter(i => i !== item));
    const newChecked = new Set(checkedItems);
    newChecked.delete(item);
    setCheckedItems(newChecked);
  };

  const allIngredients = useMemo(() => {
    const combined = [...shoppingList, ...extraItems];
    return combined.sort();
  }, [shoppingList, extraItems]);

  const progress = useMemo(() => {
    const dayMeals = ['breakfast', 'brunch', 'lunch', 'snack', 'dinner'] as MealType[];
    const done = dayMeals.filter(m => menu[currentDayName]?.[m].isDone).length;
    return (done / dayMeals.length) * 100;
  }, [menu, currentDayName]);

  const isSunday = currentDayName === 'Domingo';

  const startNewWeekPlan = () => {
    const today = new Date();
    const dateString = today.toISOString().split('T')[0];
    
    // Reset isDone marks for a new week
    const newMenu = { ...menu };
    DAYS.forEach(day => {
      (['breakfast', 'brunch', 'lunch', 'snack', 'dinner'] as MealType[]).forEach(m => {
        newMenu[day][m].isDone = false;
      });
    });
    
    setMenu(newMenu);
    setLastGenerated(dateString);
    setActiveTab('week');
  };

  return (
    <div className="max-w-md mx-auto min-h-screen pb-24 px-4 bg-natural-bg relative overflow-x-hidden text-natural-text">
      {/* Header */}
      <header className="py-8 flex flex-col border-b border-natural-border pb-6 mb-4">
        <span className="text-[11px] uppercase tracking-[0.2em] text-[#8C8A7E] font-bold mb-1">Planificador Semanal</span>
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-4xl serif italic text-natural-heading">Menú Semanal</h1>
            <p className="text-xs text-[#8C8A7E] mt-1 italic">
              Planificación Inteligente
            </p>
          </div>
          <button 
            onClick={shareMenu}
            className="p-3 bg-natural-sage text-white rounded-full hover:bg-natural-sage-dark transition-colors shadow-sm"
          >
            <Share2 size={18} />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="mt-4">
        <AnimatePresence mode="wait">
          {activeTab === 'today' && (
            <motion.div
              key="today"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="space-y-8"
            >
              <div className="flex justify-between items-center px-2">
                <span className="px-4 py-1.5 bg-natural-cream text-natural-moss rounded-full text-[10px] uppercase font-black tracking-widest shadow-sm">
                   Hoy: {currentDayName}
                </span>
                <span className="text-natural-accent font-serif italic text-sm">Vitalidad & Sabor</span>
              </div>

              {isSunday && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-natural-moss text-white rounded-[32px] p-6 shadow-xl relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Calendar size={100} />
                  </div>
                  <div className="relative z-10">
                    <h3 className="text-2xl serif italic mb-2">Modo Planificación</h3>
                    <p className="text-xs text-white/80 mb-6 leading-relaxed">
                      Es domingo. El momento perfecto para organizar tu próxima semana, revisar ingredientes y dejar todo listo.
                    </p>
                    <button 
                      onClick={startNewWeekPlan}
                      className="w-full bg-white text-natural-moss py-3 rounded-2xl font-black text-[11px] uppercase tracking-widest shadow-lg hover:bg-natural-cream transition-colors"
                    >
                      Empezar Nueva Semana
                    </button>
                  </div>
                </motion.div>
              )}

                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center px-1">
                    <span className="text-[10px] uppercase font-black tracking-widest text-[#8C8A7E]">Progreso del día</span>
                    <span className="text-[10px] font-black text-natural-moss">{Math.round(progress)}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-natural-border-light rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      className="h-full bg-natural-sage"
                    />
                  </div>
                </div>

                <div className="space-y-6">
                {(['breakfast', 'brunch', 'lunch', 'snack', 'dinner'] as MealType[]).map((mealType) => {
                  const meal = menu[currentDayName]?.[mealType];
                  if (!meal || (menu[currentDayName]?.isFree && meal.title === 'Libre')) return null;

                  const labels: Record<MealType, string> = {
                    breakfast: 'Desayuno',
                    brunch: 'Almuerzo',
                    lunch: 'Comida',
                    snack: 'Merienda',
                    dinner: 'Cena'
                  };

                  return (
                    <motion.div 
                      key={mealType}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="bg-white rounded-[32px] p-2 border border-natural-border-light shadow-sm flex items-center gap-6 cursor-pointer hover:shadow-md transition-all active:scale-[0.98]"
                      onClick={() => setSelectedMeal({ day: currentDayName, mealType })}
                    >
                      <div className="w-20 h-20 rounded-[24px] overflow-hidden flex-shrink-0 relative">
                        <img 
                          src={meal.image || 'https://via.placeholder.com/200'} 
                          alt={meal.title}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        {meal.isDone && (
                          <div className="absolute inset-0 bg-natural-moss/40 flex items-center justify-center">
                            <Check size={20} className="text-white" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 py-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="text-[9px] text-natural-accent uppercase font-black tracking-widest">{labels[mealType]}</p>
                          <div className="w-1 h-1 rounded-full bg-natural-neutral opacity-30" />
                          <p className="text-[9px] text-natural-neutral uppercase font-bold">{meal.estimatedTime}</p>
                        </div>
                        <h3 className="text-lg serif italic text-natural-heading leading-tight line-clamp-1">{meal.title}</h3>
                      </div>
                      <div className="pr-4">
                        <div className="w-8 h-8 rounded-full bg-natural-bg flex items-center justify-center text-natural-neutral group">
                          <ChevronRight size={18} className="group-hover:translate-x-0.5 transition-transform" />
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {menu[currentDayName]?.isFree && (
                <div className="flex flex-col items-center justify-center p-12 bg-white/40 border border-stone-100 rounded-[44px] text-center backdrop-blur-md shadow-sm relative overflow-hidden group">
                  <div className="absolute -top-12 -right-12 w-32 h-32 bg-natural-cream rounded-full blur-3xl opacity-50 group-hover:scale-150 transition-transform duration-1000" />
                  <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-natural-sage/10 rounded-full blur-3xl opacity-50" />
                  
                  <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center shadow-md mb-6 rotate-3 group-hover:rotate-0 transition-transform">
                    <Zap className="text-natural-accent fill-natural-accent/10" size={32} />
                  </div>
                  
                  <h3 className="text-3xl serif italic text-natural-heading mb-2">¡Domingo Libre!</h3>
                  <p className="text-sm text-natural-neutral font-medium max-w-[200px]">
                    Hoy no hay planes cerrados. Disfruta de una comida fuera o improvisa algo rico.
                  </p>
                  
                  <div className="mt-8 pt-8 border-t border-natural-border-light/40 w-full">
                    <p className="text-[10px] text-natural-accent uppercase font-black tracking-widest mb-3">Recomendación</p>
                    <div className="flex gap-2 justify-center">
                      <span className="px-3 py-1 bg-white border border-natural-border-light rounded-lg text-[9px] font-black uppercase text-natural-heading">Restaurante</span>
                      <span className="px-3 py-1 bg-white border border-natural-border-light rounded-lg text-[9px] font-black uppercase text-natural-heading">Improvisar</span>
                    </div>
                  </div>
                </div>
              )}

            </motion.div>
          )}

          {activeTab === 'week' && (
            <motion.div
              key="week"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid gap-4"
            >
              {DAYS.map((day, index) => (
                <motion.div 
                  key={day} 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`bg-white rounded-3xl overflow-hidden border transition-all ${day === currentDayName ? 'border-natural-sage ring-1 ring-natural-sage shadow-xl' : 'border-natural-border-light shadow-sm hover:shadow-md'}`}
                >
                  <div className="p-5">
                    <div className="flex justify-between items-center mb-4">
                      <h4 className="text-lg font-black uppercase tracking-widest text-natural-heading">{day}</h4>
                      {day === currentDayName && <span className="bg-natural-sage text-white text-[9px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider">Hoy</span>}
                    </div>
                    <div className="grid gap-3">
                      {menu[day].isFree ? (
                        <div className="py-8 text-center bg-natural-cream/20 rounded-2xl border border-dashed border-natural-cream/50">
                          <p className="text-xs serif italic text-natural-moss">Día para descansar y disfrutar</p>
                        </div>
                      ) : (
                        (['breakfast', 'brunch', 'lunch', 'snack', 'dinner'] as MealType[]).map((mealType) => {
                          const meal = menu[day][mealType];
                          const labels: Record<MealType, string> = {
                            breakfast: 'Desayuno',
                            brunch: 'Almuerzo',
                            lunch: 'Comida',
                            snack: 'Merienda',
                            dinner: 'Cena'
                          };
                          return (
                            <div 
                              key={mealType}
                              className="group flex items-center justify-between p-3 rounded-2xl bg-natural-bg/50 border border-natural-border-light/50 hover:bg-white hover:border-natural-sage/30 transition-all cursor-pointer"
                              onClick={() => setSelectedMeal({ day, mealType })}
                            >
                              <div className="flex items-center gap-3 overflow-hidden">
                                <div className="w-8 h-8 rounded-lg overflow-hidden flex-shrink-0">
                                  <img src={meal.image || 'https://via.placeholder.com/100'} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                                </div>
                                <div className="overflow-hidden">
                                  <p className="text-[8px] uppercase font-black tracking-widest text-[#8C8A7E]">{labels[mealType]}</p>
                                  <h5 className="text-[11px] font-bold text-natural-heading truncate serif italic">{meal.title}</h5>
                                </div>
                              </div>
                              <button 
                                onClick={(e) => { e.stopPropagation(); handleEdit(day, mealType); }}
                                className="p-1.5 text-[#8C8A7E] hover:text-natural-sage opacity-0 group-hover:opacity-100 transition-all"
                              >
                                <Edit2 size={12} />
                              </button>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'shopping' && (
            <motion.div
              key="shopping"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-[#FAFAFA] rounded-[40px] border border-natural-border-light p-8 min-h-[500px] flex flex-col shadow-inner overflow-hidden"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-natural-moss rounded-2xl flex items-center justify-center text-white shadow-lg shadow-natural-moss/20">
                    <ShoppingCart size={22} />
                  </div>
                  <div>
                    <h2 className="text-sm font-black uppercase tracking-widest text-natural-heading">Lista de Compras</h2>
                    <p className="text-[10px] text-[#8C8A7E] font-bold uppercase tracking-wider">{allIngredients.length} Artículos</p>
                  </div>
                </div>
                <button 
                  onClick={() => { setCheckedItems(new Set()); setExtraItems([]); }}
                  className="text-[10px] uppercase font-black tracking-widest text-natural-accent hover:opacity-70"
                >
                  Vaciar Todo
                </button>
              </div>

              <form onSubmit={addExtraItem} className="mb-6 flex gap-2">
                <input 
                  type="text" 
                  value={newItem}
                  onChange={(e) => setNewItem(e.target.value)}
                  placeholder="Añadir algo más..."
                  className="flex-1 bg-white border border-natural-border-light rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-natural-cream transition-all"
                />
                <button 
                  type="submit"
                  className="w-12 h-12 bg-natural-sage text-white rounded-2xl flex items-center justify-center hover:bg-natural-sage-dark shadow-sm"
                >
                  <Plus size={20} />
                </button>
              </form>
              
              {allIngredients.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-[#8C8A7E]">
                  <div className="w-20 h-20 rounded-full bg-natural-bg flex items-center justify-center mb-4">
                    <ShoppingCart className="opacity-30" size={32} />
                  </div>
                  <p className="text-xs italic serif">Tu lista está vacía</p>
                </div>
              ) : (
                <div className="space-y-3 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                  {allIngredients.map((item, idx) => (
                    <motion.div 
                      key={item + idx} 
                      layout
                      whileTap={{ scale: 0.98 }}
                      className={`flex items-center gap-4 p-4 rounded-2xl border transition-all cursor-pointer group ${checkedItems.has(item) ? 'bg-natural-bg border-transparent opacity-60' : 'bg-white border-natural-border-light shadow-sm hover:shadow-md'}`}
                      onClick={() => toggleItem(item)}
                    >
                      <div className={`w-6 h-6 rounded-lg border-2 transition-all flex items-center justify-center ${checkedItems.has(item) ? 'bg-natural-moss border-natural-moss' : 'bg-white border-natural-neutral/30'}`}>
                        {checkedItems.has(item) && <Check size={14} className="text-white" strokeWidth={4} />}
                      </div>
                      <span className={`text-sm font-medium transition-all flex-1 ${checkedItems.has(item) ? 'line-through text-[#8C8A7E]' : 'text-natural-heading'}`}>
                        {item}
                      </span>
                      {extraItems.includes(item) && (
                        <button 
                          onClick={(e) => { e.stopPropagation(); removeExtraItem(item); }}
                          className="opacity-0 group-hover:opacity-100 p-1 text-natural-accent"
                        >
                          <X size={14} />
                        </button>
                      )}
                    </motion.div>
                  ))}
                </div>
              )}

              <div className="mt-8 p-6 bg-natural-cream/30 rounded-[32px] border border-natural-cream text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5 text-natural-moss -rotate-12 translate-x-4 -translate-y-4">
                  <ChefHat size={80} />
                </div>
                <p className="text-[10px] text-natural-moss mb-1 uppercase font-black tracking-widest">Tip Semanal:</p>
                <p className="text-xs font-medium text-natural-heading italic serif leading-relaxed">"Compra productos de temporada, son más sabrosos y nutritivos."</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedMeal && (
          <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-natural-heading/40 backdrop-blur-sm"
              onClick={() => setSelectedMeal(null)}
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="bg-natural-bg w-full max-w-lg h-[90vh] sm:h-auto sm:max-h-[85vh] rounded-t-[48px] sm:rounded-[48px] relative shadow-2xl overflow-hidden flex flex-col"
            >
               {/* Hero Detail */}
               <div className="relative h-64 flex-shrink-0">
                  <img 
                    src={menu[selectedMeal.day][selectedMeal.mealType].image} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-natural-bg via-transparent to-transparent" />
                  <button 
                    onClick={() => setSelectedMeal(null)}
                    className="absolute top-6 right-6 w-12 h-12 bg-white/20 backdrop-blur-xl border border-white/30 rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-all"
                  >
                    <X size={24} />
                  </button>
               </div>

               <div className="flex-1 overflow-y-auto px-8 pb-32 pt-4">
                  <div className="mb-8">
                     <div className="flex items-center gap-3 mb-4">
                        <span className="px-3 py-1 bg-natural-cream text-natural-moss rounded-lg text-[9px] uppercase font-black tracking-widest">
                           {selectedMeal.day} • {
                             selectedMeal.mealType === 'breakfast' ? 'Desayuno' :
                             selectedMeal.mealType === 'brunch' ? 'Almuerzo' :
                             selectedMeal.mealType === 'lunch' ? 'Comida' :
                             selectedMeal.mealType === 'snack' ? 'Merienda' : 'Cena'
                           }
                        </span>
                        {menu[selectedMeal.day][selectedMeal.mealType].isDone && (
                           <span className="flex items-center gap-1.5 text-natural-moss font-black text-[9px] uppercase tracking-widest">
                              <CheckCircle2 size={12} /> Hecho
                           </span>
                        )}
                     </div>
                     <h2 className="text-4xl serif italic text-natural-heading leading-tight mb-6">
                        {menu[selectedMeal.day][selectedMeal.mealType].title}
                     </h2>
                     <div className="flex gap-4">
                        <div className="flex-1 p-4 bg-white rounded-3xl border border-natural-border-light flex flex-col items-center justify-center text-center">
                           <Clock className="text-natural-sage mb-1" size={20} />
                           <p className="text-[10px] uppercase font-black tracking-widest text-[#8C8A7E] opacity-60">Tiempo</p>
                           <p className="text-sm font-bold text-natural-heading">{menu[selectedMeal.day][selectedMeal.mealType].estimatedTime}</p>
                        </div>
                        <div className="flex-1 p-4 bg-white rounded-3xl border border-natural-border-light flex flex-col items-center justify-center text-center">
                           <BarChart className="text-natural-accent mb-1" size={20} />
                           <p className="text-[10px] uppercase font-black tracking-widest text-[#8C8A7E] opacity-60">Dificultad</p>
                           <p className="text-sm font-bold text-natural-heading">{menu[selectedMeal.day][selectedMeal.mealType].difficulty}</p>
                        </div>
                     </div>
                  </div>

                  <div className="space-y-8">
                     <section>
                        <div className="flex items-center gap-3 mb-4">
                           <div className="w-8 h-8 rounded-xl bg-natural-sage/10 text-natural-sage flex items-center justify-center">
                              <ListChecks size={18} />
                           </div>
                           <h3 className="text-sm uppercase font-black tracking-[0.2em] text-[#8C8A7E]">Ingredientes</h3>
                        </div>
                        <div className="bg-white rounded-3xl p-6 border border-natural-border-light space-y-4">
                           {menu[selectedMeal.day][selectedMeal.mealType].ingredients.map((ing, i) => (
                              <div key={i} className="flex justify-between items-center py-2 border-b border-natural-border-light/30 last:border-0 group">
                                 <div className="flex items-center gap-3">
                                    <div className="w-2 h-2 rounded-full bg-natural-sage" />
                                    <span className="text-natural-text font-medium">{ing}</span>
                                 </div>
                                 <span className="text-xs font-black text-natural-accent tracking-widest uppercase">
                                    {menu[selectedMeal.day][selectedMeal.mealType].quantities?.[i] || '-'}
                                 </span>
                              </div>
                           ))}
                        </div>
                     </section>

                     {menu[selectedMeal.day][selectedMeal.mealType].notes && (
                        <section>
                           <div className="flex items-center gap-3 mb-4">
                              <div className="w-8 h-8 rounded-xl bg-natural-accent/10 text-natural-accent flex items-center justify-center">
                                 <MessageSquare size={18} />
                              </div>
                              <h3 className="text-sm uppercase font-black tracking-[0.2em] text-[#8C8A7E]">Notas especiales</h3>
                           </div>
                           <div className="bg-natural-accent/5 rounded-3xl p-6 border border-natural-accent/10 italic text-natural-text serif leading-relaxed">
                              {menu[selectedMeal.day][selectedMeal.mealType].notes}
                           </div>
                        </section>
                     )}
                  </div>
               </div>

               <div className="absolute bottom-0 left-0 right-0 p-6 bg-natural-bg border-t border-natural-border-light">
                  <div className="flex gap-4">
                     <button 
                        onClick={() => {
                           toggleMealDone(selectedMeal.day, selectedMeal.mealType);
                           setSelectedMeal(null);
                        }}
                        className={`flex-1 py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] flex items-center justify-center gap-2 transition-all active:scale-95 ${menu[selectedMeal.day][selectedMeal.mealType].isDone ? 'bg-natural-moss text-white' : 'bg-natural-heading text-white'}`}
                     >
                        {menu[selectedMeal.day][selectedMeal.mealType].isDone ? <Check size={20} /> : <CheckCircle2 size={20} />}
                        <span>{menu[selectedMeal.day][selectedMeal.mealType].isDone ? 'Pendiente' : 'Hecho'}</span>
                     </button>
                  </div>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-[340px] bg-stone-900 text-white rounded-full p-2 flex justify-between shadow-2xl z-40 backdrop-blur-md bg-opacity-95 border border-white/5">
        {[
          { id: 'today', icon: Utensils, label: 'Hoy' },
          { id: 'week', icon: Calendar, label: 'Semana' },
          { id: 'shopping', icon: ShoppingCart, label: 'Compra' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 flex flex-col items-center justify-center gap-1 px-4 py-2.5 rounded-full transition-all relative ${activeTab === tab.id ? 'text-natural-cream' : 'text-stone-500 hover:text-stone-300'}`}
          >
            {activeTab === tab.id && (
              <motion.div 
                layoutId="activeTabBg"
                className="absolute inset-0 bg-white/10 rounded-full"
                transition={{ type: 'spring', bounce: 0.3, duration: 0.6 }}
              />
            )}
            <tab.icon size={18} className={activeTab === tab.id ? 'scale-110' : ''} />
            <span className="text-[9px] font-black uppercase tracking-widest">{tab.label}</span>
          </button>
        ))}
      </nav>

      {/* Edit Modal */}
      <AnimatePresence>
        {editingDay && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm"
              onClick={() => setEditingDay(null)}
            />
            <motion.div 
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.9 }}
              className="bg-white w-full max-w-sm rounded-[32px] p-8 relative shadow-2xl overflow-hidden border border-natural-border-light"
            >
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="serif italic text-2xl text-natural-heading">Editar Menú</h3>
                  <p className="text-[10px] font-bold text-[#8C8A7E] uppercase tracking-widest">
                    {editingDay.day} • {
                      editingDay.mealType === 'breakfast' ? 'Desayuno' :
                      editingDay.mealType === 'brunch' ? 'Almuerzo' :
                      editingDay.mealType === 'lunch' ? 'Comida' :
                      editingDay.mealType === 'snack' ? 'Merienda' : 'Cena'
                    }
                  </p>
                </div>
                <button onClick={() => setEditingDay(null)} className="p-2 hover:bg-natural-bg rounded-full transition-colors">
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between items-end">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-[#8C8A7E]">Nombre del plato</label>
                    {editingDay && hasDuplicate(editValue.title, editingDay.day) && (
                      <span className="text-[9px] text-natural-accent font-black uppercase flex items-center gap-1">
                        <Flame size={10} /> Plato repetido
                      </span>
                    )}
                  </div>
                  <input 
                    type="text" 
                    value={editValue.title}
                    onChange={(e) => setEditValue({ ...editValue, title: e.target.value })}
                    className={`w-full bg-natural-bg border rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-natural-cream transition-all text-natural-text font-medium ${editingDay && hasDuplicate(editValue.title, editingDay.day) ? 'border-natural-accent/40 bg-natural-accent/5' : 'border-natural-border'}`}
                    placeholder="Ej: Pasta boloñesa..."
                    autoFocus
                  />
                  {getSubstitutions(editValue.title).length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      <span className="text-[9px] text-[#8C8A7E] uppercase font-bold py-1">Cambio:</span>
                      {getSubstitutions(editValue.title).map((sub, i) => (
                        <button 
                          key={i}
                          onClick={() => setEditValue({ ...editValue, title: sub.to })}
                          className="px-2 py-1 bg-natural-cream text-natural-moss rounded-lg text-[9px] font-black uppercase tracking-wider hover:bg-natural-moss hover:text-white transition-colors"
                        >
                          Usar {sub.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-[#8C8A7E]">Ingredientes (listos para comprar)</label>
                  <textarea 
                    value={editValue.ingredients}
                    onChange={(e) => setEditValue({ ...editValue, ingredients: e.target.value })}
                    className="w-full bg-natural-bg border-natural-border border rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-natural-cream transition-all h-24 resize-none text-natural-text text-sm"
                    placeholder="Separados por coma..."
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-[#8C8A7E]">Cantidades (mismo orden que ingredientes)</label>
                  <input 
                    type="text" 
                    value={editValue.quantities}
                    onChange={(e) => setEditValue({ ...editValue, quantities: e.target.value })}
                    className="w-full bg-natural-bg border-natural-border border rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-natural-cream transition-all text-natural-text text-[10px]"
                    placeholder="Ej: 200g, 2 uds..."
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-[#8C8A7E]">Tiempo</label>
                    <input 
                      type="text" 
                      value={editValue.time}
                      onChange={(e) => setEditValue({ ...editValue, time: e.target.value })}
                      className="w-full bg-natural-bg border-natural-border border rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-natural-cream transition-all text-natural-text text-[10px]"
                      placeholder="Ej: 20 min"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-[#8C8A7E]">Dificultad</label>
                    <select 
                      value={editValue.difficulty}
                      onChange={(e) => setEditValue({ ...editValue, difficulty: e.target.value as any })}
                      className="w-full bg-natural-bg border-natural-border border rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-natural-cream transition-all text-natural-text text-[10px]"
                    >
                      <option value="Fácil">Fácil</option>
                      <option value="Media">Media</option>
                      <option value="Avanzada">Avanzada</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-[#8C8A7E]">Imagen (Unsplash URL)</label>
                  <input 
                    type="text" 
                    value={editValue.image}
                    onChange={(e) => setEditValue({ ...editValue, image: e.target.value })}
                    className="w-full bg-natural-bg border-natural-border border rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-natural-cream transition-all text-natural-text text-[10px]"
                    placeholder="https://images.unsplash.com/..."
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-[#8C8A7E]">Notas/Preparación</label>
                  <textarea 
                    value={editValue.notes}
                    onChange={(e) => setEditValue({ ...editValue, notes: e.target.value })}
                    className="w-full bg-natural-bg border-natural-border border rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-natural-cream transition-all h-20 resize-none text-natural-text text-[10px]"
                    placeholder="Instrucciones o preferencias..."
                  />
                </div>
              </div>

              <button 
                onClick={saveEdit}
                className="w-full mt-8 bg-natural-heading text-white rounded-2xl py-4 font-bold flex items-center justify-center gap-2 hover:bg-black transition-colors shadow-lg"
              >
                <Check size={18} />
                <span>Actualizar Menú</span>
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Share Toast */}
      <AnimatePresence>
        {showShareToast && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-natural-heading text-white px-6 py-3 rounded-full text-sm font-medium shadow-xl z-50 flex items-center gap-2 border border-natural-sage/20"
          >
            <Share2 size={16} />
            <span>Enlace de menú copiado</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
