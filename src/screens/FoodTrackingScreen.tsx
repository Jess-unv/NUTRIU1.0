// screens/FoodTrackingScreen.tsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  FlatList,
  Alert,
  Modal,
  Image,
  SafeAreaView,
} from 'react-native';
import { colors } from '../styles/colors';
import Icon from 'react-native-vector-icons/MaterialIcons';

// Tipos
type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack';

interface FoodItem {
  id: number;
  name: string;
  category: string;
  caloriesPer100g: number;
  protein: number;
  carbs: number;
  fat: number;
  unit: string;
  image: any;
  commonPortions: Array<{name: string, value: number}>;
}

interface MealEntry {
  id: string;
  mealType: MealType;
  food: FoodItem;
  quantity: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  timestamp: string;
}

// Base de datos de alimentos
const FOOD_DATABASE: FoodItem[] = [
  { 
    id: 1, 
    name: 'Pechuga de pollo', 
    category: 'Proteína', 
    caloriesPer100g: 165,
    protein: 31,
    carbs: 0,
    fat: 3.6,
    unit: 'g',
    image: require('../../assets/pollo.jpg'),
    commonPortions: [
      {name: '1/2 pechuga (150g)', value: 150},
      {name: '1 pechuga (200g)', value: 200},
      {name: 'Porción grande (250g)', value: 250}
    ]
  },
  { 
    id: 2, 
    name: 'Arroz integral', 
    category: 'Carbohidratos', 
    caloriesPer100g: 112,
    protein: 2.6,
    carbs: 23,
    fat: 0.9,
    unit: 'g',
    image: require('../../assets/arroz.jpg'),
    commonPortions: [
      {name: '1/2 taza (100g)', value: 100},
      {name: '1 taza (200g)', value: 200},
      {name: 'Porción grande (250g)', value: 250}
    ]
  },
  { 
    id: 3, 
    name: 'Manzana', 
    category: 'Frutas', 
    caloriesPer100g: 52,
    protein: 0.3,
    carbs: 14,
    fat: 0.2,
    unit: 'g',
    image: require('../../assets/manzana.jpg'),
    commonPortions: [
      {name: 'Pequeña (120g)', value: 120},
      {name: 'Mediana (180g)', value: 180},
      {name: 'Grande (250g)', value: 250}
    ]
  },
  { 
    id: 4, 
    name: 'Brócoli', 
    category: 'Vegetales', 
    caloriesPer100g: 34,
    protein: 2.8,
    carbs: 7,
    fat: 0.4,
    unit: 'g',
    image: require('../../assets/brocoli.jpg'),
    commonPortions: [
      {name: '1 taza (90g)', value: 90},
      {name: '1/2 plato (150g)', value: 150},
      {name: 'Plato completo (200g)', value: 200}
    ]
  },
  { 
    id: 5, 
    name: 'Yogur griego', 
    category: 'Lácteos', 
    caloriesPer100g: 59,
    protein: 10,
    carbs: 3.6,
    fat: 0.4,
    unit: 'g',
    image: require('../../assets/yogurt.jpg'),
    commonPortions: [
      {name: 'Envase pequeño (125g)', value: 125},
      {name: 'Envase mediano (170g)', value: 170},
      {name: 'Envase grande (250g)', value: 250}
    ]
  },
  { 
    id: 6, 
    name: 'Almendras', 
    category: 'Grasas saludables', 
    caloriesPer100g: 579,
    protein: 21,
    carbs: 22,
    fat: 50,
    unit: 'g',
    image: require('../../assets/almendras.jpg'),
    commonPortions: [
      {name: '1 puñado (30g)', value: 30},
      {name: '2 puñados (50g)', value: 50},
      {name: 'Porción grande (70g)', value: 70}
    ]
  },
  { 
    id: 7, 
    name: 'Salmón', 
    category: 'Proteína', 
    caloriesPer100g: 208,
    protein: 20,
    carbs: 0,
    fat: 13,
    unit: 'g',
    image: require('../../assets/salmon.jpg'),
    commonPortions: [
      {name: 'Filete pequeño (150g)', value: 150},
      {name: 'Filete mediano (200g)', value: 200},
      {name: 'Filete grande (250g)', value: 250}
    ]
  },
  { 
    id: 8, 
    name: 'Avena', 
    category: 'Carbohidratos', 
    caloriesPer100g: 389,
    protein: 16.9,
    carbs: 66,
    fat: 6.9,
    unit: 'g',
    image: require('../../assets/avena.jpg'),
    commonPortions: [
      {name: '1/4 taza (40g)', value: 40},
      {name: '1/2 taza (80g)', value: 80},
      {name: '1 taza (160g)', value: 160}
    ]
  },
  { 
    id: 9, 
    name: 'Huevos', 
    category: 'Proteína', 
    caloriesPer100g: 155,
    protein: 13,
    carbs: 1.1,
    fat: 11,
    unit: 'unidades',
    image: require('../../assets/huevos.jpg'),
    commonPortions: [
      {name: '1 huevo (50g)', value: 50},
      {name: '2 huevos (100g)', value: 100},
      {name: '3 huevos (150g)', value: 150}
    ]
  },
  { 
    id: 10, 
    name: 'Espinacas', 
    category: 'Vegetales', 
    caloriesPer100g: 23,
    protein: 2.9,
    carbs: 3.6,
    fat: 0.4,
    unit: 'g',
    image: require('../../assets/espinaca.jpg'),
    commonPortions: [
      {name: '1 taza (30g)', value: 30},
      {name: '2 tazas (60g)', value: 60},
      {name: 'Ensalada (100g)', value: 100}
    ]
  },
];

// Objetivo diario (puedes hacerlo configurable después)
const DAILY_GOAL = {
  calories: 2000,
  protein: 150,
  carbs: 250,
  fat: 65
};

export default function FoodTrackingScreen({ navigation }: any) {
  // Estados principales
  const [selectedMeal, setSelectedMeal] = useState<MealType>('breakfast');
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);
  const [quantity, setQuantity] = useState<string>('100');
  const [todayEntries, setTodayEntries] = useState<MealEntry[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchModal, setShowSearchModal] = useState(false);
  
  // Totales del día
  const [dailyTotals, setDailyTotals] = useState({
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0
  });

  // Filtro de alimentos para búsqueda
  const filteredFoods = FOOD_DATABASE.filter(food =>
    food.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    food.category.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 10); // Limitar a 10 resultados

  // Calcular nutrientes basados en cantidad
  const calculateNutrition = (food: FoodItem, qty: number) => {
    const ratio = qty / 100;
    return {
      calories: Math.round(food.caloriesPer100g * ratio),
      protein: Math.round(food.protein * ratio * 10) / 10,
      carbs: Math.round(food.carbs * ratio * 10) / 10,
      fat: Math.round(food.fat * ratio * 10) / 10
    };
  };

  // Actualizar totales diarios
  useEffect(() => {
    const totals = todayEntries.reduce((acc, entry) => ({
      calories: acc.calories + entry.calories,
      protein: acc.protein + entry.protein,
      carbs: acc.carbs + entry.carbs,
      fat: acc.fat + entry.fat
    }), { calories: 0, protein: 0, carbs: 0, fat: 0 });
    
    setDailyTotals(totals);
  }, [todayEntries]);

  // Agregar comida al registro
  const handleAddFood = () => {
    if (!selectedFood) {
      Alert.alert('Selecciona un alimento', 'Elige un alimento de la lista');
      return;
    }

    const qty = parseFloat(quantity);
    if (isNaN(qty) || qty <= 0) {
      Alert.alert('Cantidad inválida', 'Ingresa una cantidad válida');
      return;
    }

    const nutrition = calculateNutrition(selectedFood, qty);
    
    const newEntry: MealEntry = {
      id: Date.now().toString(),
      mealType: selectedMeal,
      food: selectedFood,
      quantity: qty,
      ...nutrition,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setTodayEntries(prev => [...prev, newEntry]);
    
    // Mostrar confirmación
    Alert.alert(
      ' Alimento agregado',
      `Agregaste ${qty}${selectedFood.unit} de ${selectedFood.name} a tu ${getMealLabel(selectedMeal)}`,
      [{ text: 'OK' }]
    );

    // Reset form
    setSelectedFood(null);
    setQuantity('100');
  };

  // Eliminar entrada del registro
  const handleDeleteEntry = (id: string) => {
    setTodayEntries(prev => prev.filter(entry => entry.id !== id));
  };

  // Traducción de tipos de comida
  const getMealLabel = (meal: MealType): string => {
    const labels = {
      breakfast: 'Desayuno',
      lunch: 'Comida',
      dinner: 'Cena',
      snack: 'Snack'
    };
    return labels[meal];
  };

  // Color por categoría
  const getCategoryColor = (category: string) => {
    const colorsMap: { [key: string]: string } = {
      'Proteína': '#FF6B6B',
      'Carbohidratos': '#4ECDC4',
      'Vegetales': '#45B7D1',
      'Frutas': '#96CEB4',
      'Lácteos': '#FFEAA7',
      'Grasas saludables': '#DDA0DD'
    };
    return colorsMap[category] || colors.primary;
  };

  // Calcular porcentaje del objetivo
  const calculatePercentage = (current: number, goal: number) => {
    return Math.min(Math.round((current / goal) * 100), 100);
  };

  // Renderizar alimento en buscador
  const renderFoodItem = ({ item }: { item: FoodItem }) => (
    <TouchableOpacity
      style={styles.foodResultItem}
      onPress={() => {
        setSelectedFood(item);
        setSearchQuery('');
        setShowSearchModal(false);
        setQuantity(item.commonPortions[0]?.value.toString() || '100');
      }}
    >
      <Image source={item.image} style={styles.foodResultImage} />
      <View style={styles.foodResultInfo}>
        <Text style={styles.foodResultName}>{item.name}</Text>
        <View style={styles.foodResultDetails}>
          <Text style={[styles.foodResultCategory, { color: getCategoryColor(item.category) }]}>
            {item.category}
          </Text>
          <Text style={styles.foodResultCalories}>
            {item.caloriesPer100g} cal/100{item.unit}
          </Text>
        </View>
      </View>
      <Icon name="chevron-right" size={20} color={colors.gray} />
    </TouchableOpacity>
  );

  // Renderizar entrada en el historial
  const renderMealEntry = ({ item }: { item: MealEntry }) => (
    <View style={styles.mealEntry}>
      <View style={styles.mealEntryHeader}>
        <View style={styles.mealEntryFoodInfo}>
          <Image source={item.food.image} style={styles.mealEntryImage} />
          <View>
            <Text style={styles.mealEntryName}>{item.food.name}</Text>
            <View style={styles.mealEntryMeta}>
              <Text style={styles.mealEntryType}>{getMealLabel(item.mealType)}</Text>
              <Text style={styles.mealEntryTime}>• {item.timestamp}</Text>
            </View>
          </View>
        </View>
        <TouchableOpacity onPress={() => handleDeleteEntry(item.id)}>
          <Icon name="close" size={20} color={colors.secondary} />
        </TouchableOpacity>
      </View>
      
      <View style={styles.mealEntryDetails}>
        <Text style={styles.mealEntryQuantity}>
          {item.quantity}{item.food.unit}
        </Text>
        <View style={styles.mealEntryNutrition}>
          <Text style={styles.nutritionValue}>{item.calories} cal</Text>
          <Text style={styles.nutritionLabel}>Calorías</Text>
        </View>
        <View style={styles.mealEntryNutrition}>
          <Text style={styles.nutritionValue}>{item.protein}g</Text>
          <Text style={styles.nutritionLabel}>Proteína</Text>
        </View>
        <View style={styles.mealEntryNutrition}>
          <Text style={styles.nutritionValue}>{item.carbs}g</Text>
          <Text style={styles.nutritionLabel}>Carbs</Text>
        </View>
        <View style={styles.mealEntryNutrition}>
          <Text style={styles.nutritionValue}>{item.fat}g</Text>
          <Text style={styles.nutritionLabel}>Grasas</Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header y título */}
        <View style={styles.header}>
          <Text style={styles.title}> Registro de Alimentos</Text>
          <Text style={styles.subtitle}>Lleva un control de tu nutrición diaria</Text>
        </View>

        {/* Resumen del día */}
        <View style={styles.dailySummary}>
          <Text style={styles.summaryTitle}>Tu día hoy</Text>
          
          <View style={styles.progressSection}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressLabel}>Calorías</Text>
              <Text style={styles.progressValue}>
                {dailyTotals.calories} / {DAILY_GOAL.calories} cal
              </Text>
            </View>
            <View style={styles.progressBar}>
              <View 
                style={[
                  styles.progressFill, 
                  { 
                    width: `${calculatePercentage(dailyTotals.calories, DAILY_GOAL.calories)}%`,
                    backgroundColor: calculatePercentage(dailyTotals.calories, DAILY_GOAL.calories) > 100 ? '#FF6B6B' : colors.primary
                  }
                ]} 
              />
            </View>
          </View>

          <View style={styles.macrosContainer}>
            <View style={styles.macroItem}>
              <Text style={[styles.macroValue, { color: '#FF6B6B' }]}>{dailyTotals.protein}g</Text>
              <Text style={styles.macroLabel}>Proteína</Text>
            </View>
            <View style={styles.macroItem}>
              <Text style={[styles.macroValue, { color: '#4ECDC4' }]}>{dailyTotals.carbs}g</Text>
              <Text style={styles.macroLabel}>Carbs</Text>
            </View>
            <View style={styles.macroItem}>
              <Text style={[styles.macroValue, { color: '#DDA0DD' }]}>{dailyTotals.fat}g</Text>
              <Text style={styles.macroLabel}>Grasas</Text>
            </View>
          </View>
        </View>

        {/* Formulario para agregar alimentos */}
        <View style={styles.formContainer}>
          <Text style={styles.formTitle}>Agregar nuevo alimento</Text>
          
          {/* Selector de tipo de comida */}
          <View style={styles.mealSelector}>
            {(['breakfast', 'lunch', 'dinner', 'snack'] as MealType[]).map((meal) => (
              <TouchableOpacity
                key={meal}
                style={[
                  styles.mealButton,
                  selectedMeal === meal && styles.mealButtonActive
                ]}
                onPress={() => setSelectedMeal(meal)}
              >
                <Text style={[
                  styles.mealButtonText,
                  selectedMeal === meal && styles.mealButtonTextActive
                ]}>
                  {getMealLabel(meal)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Buscador de alimentos */}
          <TouchableOpacity 
            style={styles.searchButton}
            onPress={() => setShowSearchModal(true)}
          >
            {selectedFood ? (
              <View style={styles.selectedFoodPreview}>
                <Image source={selectedFood.image} style={styles.selectedFoodImage} />
                <View style={styles.selectedFoodInfo}>
                  <Text style={styles.selectedFoodName}>{selectedFood.name}</Text>
                  <Text style={styles.selectedFoodCategory}>{selectedFood.category}</Text>
                </View>
                <Icon name="edit" size={20} color={colors.primary} />
              </View>
            ) : (
              <>
                <Icon name="search" size={20} color={colors.gray} />
                <Text style={styles.searchButtonText}>Buscar alimento...</Text>
              </>
            )}
          </TouchableOpacity>

          {/* Cantidad */}
          <View style={styles.quantitySection}>
            <Text style={styles.quantityLabel}>Cantidad</Text>
            <View style={styles.quantityInputContainer}>
              <TextInput
                style={styles.quantityInput}
                value={quantity}
                onChangeText={setQuantity}
                keyboardType="numeric"
                placeholder="100"
              />
              {selectedFood && (
                <Text style={styles.quantityUnit}>{selectedFood.unit}</Text>
              )}
            </View>
            
            {/* Porciones comunes */}
            {selectedFood && (
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.portionsScroll}>
                {selectedFood.commonPortions.map((portion, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.portionButton}
                    onPress={() => setQuantity(portion.value.toString())}
                  >
                    <Text style={styles.portionButtonText}>{portion.name}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            )}
          </View>

          {/* Previsualización nutricional */}
          {selectedFood && quantity && !isNaN(parseFloat(quantity)) && (
            <View style={styles.nutritionPreview}>
              <Text style={styles.nutritionPreviewTitle}>Valor nutricional:</Text>
              <View style={styles.nutritionPreviewGrid}>
                <View style={styles.nutritionPreviewItem}>
                  <Text style={styles.nutritionPreviewValue}>
                    {calculateNutrition(selectedFood, parseFloat(quantity)).calories}
                  </Text>
                  <Text style={styles.nutritionPreviewLabel}>Calorías</Text>
                </View>
                <View style={styles.nutritionPreviewItem}>
                  <Text style={styles.nutritionPreviewValue}>
                    {calculateNutrition(selectedFood, parseFloat(quantity)).protein}g
                  </Text>
                  <Text style={styles.nutritionPreviewLabel}>Proteína</Text>
                </View>
                <View style={styles.nutritionPreviewItem}>
                  <Text style={styles.nutritionPreviewValue}>
                    {calculateNutrition(selectedFood, parseFloat(quantity)).carbs}g
                  </Text>
                  <Text style={styles.nutritionPreviewLabel}>Carbs</Text>
                </View>
                <View style={styles.nutritionPreviewItem}>
                  <Text style={styles.nutritionPreviewValue}>
                    {calculateNutrition(selectedFood, parseFloat(quantity)).fat}g
                  </Text>
                  <Text style={styles.nutritionPreviewLabel}>Grasas</Text>
                </View>
              </View>
            </View>
          )}

          {/* Botón para agregar */}
          <TouchableOpacity
            style={[styles.addButton, !selectedFood && styles.addButtonDisabled]}
            onPress={handleAddFood}
            disabled={!selectedFood}
          >
            <Icon name="add-circle" size={20} color={colors.white} />
            <Text style={styles.addButtonText}>Agregar a {getMealLabel(selectedMeal)}</Text>
          </TouchableOpacity>
        </View>

        {/* Historial del día */}
        {todayEntries.length > 0 ? (
          <View style={styles.historySection}>
            <View style={styles.historyHeader}>
              <Text style={styles.historyTitle}> Alimentos de hoy</Text>
              <TouchableOpacity onPress={() => setTodayEntries([])}>
                <Text style={styles.clearButton}>Limpiar todo</Text>
              </TouchableOpacity>
            </View>
            
            <FlatList
              data={todayEntries}
              renderItem={renderMealEntry}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
              style={styles.historyList}
            />
          </View>
        ) : (
          <View style={styles.emptyState}>
            <Icon name="restaurant" size={60} color={colors.gray} />
            <Text style={styles.emptyStateTitle}>No hay alimentos registrados hoy</Text>
            <Text style={styles.emptyStateText}>
              Comienza agregando tu primer alimento usando el formulario arriba
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Modal de búsqueda */}
      <Modal
        visible={showSearchModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowSearchModal(false)}
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Buscar alimento</Text>
            <TouchableOpacity onPress={() => setShowSearchModal(false)}>
              <Icon name="close" size={24} color={colors.text} />
            </TouchableOpacity>
          </View>
          
          <View style={styles.searchContainer}>
            <Icon name="search" size={20} color={colors.gray} style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Escribe el nombre del alimento..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoFocus={true}
            />
          </View>

          <FlatList
            data={filteredFoods}
            renderItem={renderFoodItem}
            keyExtractor={(item) => item.id.toString()}
            style={styles.searchResults}
            ListEmptyComponent={
              <View style={styles.noResults}>
                <Icon name="fastfood" size={50} color={colors.gray} />
                <Text style={styles.noResultsText}>
                  {searchQuery ? 'No se encontraron resultados' : 'Escribe para buscar alimentos'}
                </Text>
              </View>
            }
          />
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  header: {
    marginBottom: 25,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: colors.secondary,
  },
  dailySummary: {
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: 20,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 15,
  },
  progressSection: {
    marginBottom: 20,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '600',
  },
  progressValue: {
    fontSize: 14,
    color: colors.secondary,
    fontWeight: '600',
  },
  progressBar: {
    height: 10,
    backgroundColor: '#E0E0E0',
    borderRadius: 5,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 5,
  },
  macrosContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  macroItem: {
    alignItems: 'center',
  },
  macroValue: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  macroLabel: {
    fontSize: 12,
    color: colors.secondary,
  },
  formContainer: {
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: 20,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 15,
  },
  mealSelector: {
    flexDirection: 'row',
    marginBottom: 20,
    backgroundColor: '#F5F5F5',
    borderRadius: 10,
    padding: 4,
  },
  mealButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
  mealButtonActive: {
    backgroundColor: colors.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  mealButtonText: {
    fontSize: 14,
    color: colors.secondary,
    fontWeight: '600',
  },
  mealButtonTextActive: {
    color: colors.primary,
    fontWeight: 'bold',
  },
  searchButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E9ECEF',
    borderStyle: 'dashed',
  },
  searchButtonText: {
    marginLeft: 10,
    fontSize: 16,
    color: colors.gray,
  },
  selectedFoodPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  selectedFoodImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  selectedFoodInfo: {
    flex: 1,
    marginLeft: 12,
  },
  selectedFoodName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 2,
  },
  selectedFoodCategory: {
    fontSize: 12,
    color: colors.secondary,
  },
  quantitySection: {
    marginBottom: 20,
  },
  quantityLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 10,
  },
  quantityInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.gray,
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 10,
  },
  quantityInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 12,
    color: colors.text,
  },
  quantityUnit: {
    fontSize: 14,
    color: colors.secondary,
  },
  portionsScroll: {
    marginTop: 5,
  },
  portionButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    backgroundColor: '#E8F5E8',
    borderRadius: 20,
    marginRight: 10,
  },
  portionButtonText: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: '600',
  },
  nutritionPreview: {
    backgroundColor: '#F8F9FA',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
  },
  nutritionPreviewTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 10,
  },
  nutritionPreviewGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  nutritionPreviewItem: {
    alignItems: 'center',
  },
  nutritionPreviewValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 2,
  },
  nutritionPreviewLabel: {
    fontSize: 11,
    color: colors.secondary,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 10,
  },
  addButtonDisabled: {
    backgroundColor: colors.gray,
  },
  addButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  historySection: {
    marginBottom: 30,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  historyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
  clearButton: {
    fontSize: 14,
    color: '#FF6B6B',
    fontWeight: '600',
  },
  historyList: {
    marginBottom: 20,
  },
  mealEntry: {
    backgroundColor: colors.white,
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  mealEntryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  mealEntryFoodInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  mealEntryImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  mealEntryName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 2,
  },
  mealEntryMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  mealEntryType: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: '600',
  },
  mealEntryTime: {
    fontSize: 12,
    color: colors.gray,
    marginLeft: 5,
  },
  mealEntryDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  mealEntryQuantity: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  mealEntryNutrition: {
    alignItems: 'center',
  },
  nutritionValue: {
    fontSize: 13,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 2,
  },
  nutritionLabel: {
    fontSize: 10,
    color: colors.secondary,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginTop: 15,
    marginBottom: 8,
  },
  emptyStateText: {
    fontSize: 14,
    color: colors.secondary,
    textAlign: 'center',
    paddingHorizontal: 40,
  },
  // Estilos del modal de búsqueda
  modalContainer: {
    flex: 1,
    backgroundColor: colors.white,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    marginHorizontal: 20,
    marginVertical: 15,
    paddingHorizontal: 15,
    borderRadius: 10,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 12,
    color: colors.text,
  },
  searchResults: {
    flex: 1,
    paddingHorizontal: 20,
  },
  foodResultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  foodResultImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  foodResultInfo: {
    flex: 1,
    marginLeft: 15,
  },
  foodResultName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  foodResultDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  foodResultCategory: {
    fontSize: 12,
    fontWeight: '600',
  },
  foodResultCalories: {
    fontSize: 12,
    color: colors.secondary,
  },
  noResults: {
    alignItems: 'center',
    paddingTop: 50,
  },
  noResultsText: {
    fontSize: 16,
    color: colors.secondary,
    marginTop: 15,
    textAlign: 'center',
  },
});