import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  Alert,
  Dimensions
} from 'react-native';
import { colors } from '../styles/colors';

// Obtener dimensiones de la pantalla
const { width } = Dimensions.get('window');

export default function MyRoutinesScreen() {
  const [routine, setRoutine] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [expandedDay, setExpandedDay] = useState(null);
  const [weeklyProgress, setWeeklyProgress] = useState(0);
  const [completedDays, setCompletedDays] = useState([]);

  // Datos iniciales sin emojis
  const initialRoutine = {
    title: 'Rutina Fitness Personalizada',
    assignedBy: 'Dr. Miguel Torres',
    assignmentDate: '20 de Noviembre, 2025',
    description: 'Programa de ejercicio diseñado para complementar tu plan nutricional y mejorar tu condición física progresivamente.',
    days: {
      lunes: {
        title: 'Inicio de Semana Activo',
        exercises: 'Cardio: 30 min caminata rápida\nFuerza: 3 series de 15 sentadillas\nFlexibilidad: 10 min estiramientos',
        intensity: 'media',
        duration: '55 min',
        calories: '280 kcal'
      },
      martes: {
        title: 'Recuperación Activa',
        exercises: 'Descanso activo: 20 min yoga\nEnfoque en recuperación muscular\nEstiramientos suaves',
        intensity: 'baja',
        duration: '20 min',
        calories: '120 kcal'
      },
      miercoles: {
        title: 'Día de Fuerza',
        exercises: 'Cardio: 25 min bicicleta\nFuerza: 3 series de 12 flexiones\nCore: 2 series de plancha 30 seg',
        intensity: 'alta',
        duration: '50 min',
        calories: '320 kcal'
      },
      jueves: {
        title: 'Entrenamiento Funcional',
        exercises: 'Entrenamiento funcional: 20 min\nEjercicios con peso corporal\nEnfoque en resistencia',
        intensity: 'media',
        duration: '20 min',
        calories: '180 kcal'
      },
      viernes: {
        title: 'Cardio Intensivo',
        exercises: 'Cardio: 30 min natación o elíptica\nFuerza: 3 series de 15 lunges\nFlexibilidad: 10 min estiramientos',
        intensity: 'alta',
        duration: '55 min',
        calories: '350 kcal'
      },
      sabado: {
        title: 'Actividad Recreativa',
        exercises: 'Actividad recreativa: 45 min\nCaminata al aire libre o deporte favorito',
        intensity: 'media',
        duration: '45 min',
        calories: '250 kcal'
      },
      domingo: {
        title: 'Descanso Total',
        exercises: 'Descanso completo\nPermite la recuperación muscular\nHidratación importante',
        intensity: 'descanso',
        duration: '-',
        calories: '-'
      }
    }
  };

  useEffect(() => {
    loadRoutineData();
  }, []);

  const loadRoutineData = () => {
    setLoading(true);
    // Simular carga de API
    setTimeout(() => {
      setRoutine(initialRoutine);
      // Simular días completados (3/7)
      setCompletedDays(['lunes', 'miercoles', 'viernes']);
      setWeeklyProgress(43); // 3/7 = 43%
      setLoading(false);
    }, 800);
  };

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const toggleDayExpansion = (day) => {
    setExpandedDay(expandedDay === day ? null : day);
  };

  const toggleDayCompletion = (day) => {
    const newCompletedDays = [...completedDays];
    const index = newCompletedDays.indexOf(day);
    
    if (index > -1) {
      newCompletedDays.splice(index, 1);
    } else {
      newCompletedDays.push(day);
    }
    
    setCompletedDays(newCompletedDays);
    
    // Actualizar progreso
    const progress = Math.round((newCompletedDays.length / 7) * 100);
    setWeeklyProgress(progress);
    
    // Feedback visual
    Alert.alert(
      day === 'domingo' ? 'Descanso Importante' : 'Excelente Trabajo',
      day === 'domingo' 
        ? 'El descanso es parte fundamental del entrenamiento'
        : `Has completado el ${getDayDisplayName(day)}`,
      [{ text: 'Continuar' }]
    );
  };

  const getDayDisplayName = (dayKey) => {
    const names = {
      lunes: 'Lunes',
      martes: 'Martes',
      miercoles: 'Miércoles',
      jueves: 'Jueves',
      viernes: 'Viernes',
      sabado: 'Sábado',
      domingo: 'Domingo'
    };
    return names[dayKey] || dayKey;
  };

  const getIntensityColor = (intensity) => {
    const colorsMap = {
      alta: '#ef4444',
      media: '#f59e0b',
      baja: '#10b981',
      descanso: '#6b7280'
    };
    return colorsMap[intensity] || colors.primary;
  };

  const getIntensityBackground = (intensity) => {
    const bgMap = {
      alta: '#fef2f2',
      media: '#fef3c7',
      baja: '#f0fdf4',
      descanso: '#f3f4f6'
    };
    return bgMap[intensity] || '#f8fafc';
  };

  // Función para truncar texto largo
  const truncateText = (text, maxLength) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength - 3) + '...';
  };

  // ESTADO DE CARGA
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingTitle}>Preparando tu rutina</Text>
        <Text style={styles.loadingSubtitle}>Cargando plan personalizado...</Text>
      </View>
    );
  }

  // ESTADO SIN RUTINA
  if (!routine) {
    return (
      <View style={styles.emptyContainer}>
        <View style={styles.emptyIcon}>
          <Text style={styles.emptyIconText}>🏋</Text>
        </View>
        <Text style={styles.emptyTitle}>No tienes rutinas activas</Text>
        <Text style={styles.emptyDescription}>
          Contacta con tu nutricionista para obtener un plan de ejercicios personalizado según tus objetivos y condición física.
        </Text>
        <TouchableOpacity style={styles.primaryButton}>
          <Text style={styles.buttonText}>Solicitar Rutina</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>Explorar Rutinas Básicas</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* HEADER MEJORADO */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle} numberOfLines={1}>Mis Rutinas</Text>
          <Text style={styles.headerSubtitle} numberOfLines={1}>Sigue tu progreso semanal</Text>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
        contentContainerStyle={styles.scrollContent}
      >
        {/* TARJETA DE PROGRESO */}
        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle} numberOfLines={1}>
              Progreso Semanal
            </Text>
            <View style={styles.progressBadge}>
              <Text style={styles.progressBadgeText}>{weeklyProgress}%</Text>
            </View>
          </View>
          
          <View style={styles.progressBarContainer}>
            <View style={styles.progressBarBackground}>
              <View 
                style={[
                  styles.progressBarFill, 
                  { width: `${weeklyProgress}%` }
                ]} 
              />
            </View>
            <View style={styles.progressLabels}>
              <Text style={styles.progressLabel} numberOfLines={1}>
                {completedDays.length} de 7 días completados
              </Text>
            </View>
          </View>
        </View>

        {/* INFO RUTINA */}
        <View style={styles.infoCard}>
          <View style={styles.infoHeader}>
            <View style={styles.infoTitleContainer}>
              <Text style={styles.infoTitle} numberOfLines={2}>
                {routine.title}
              </Text>
              <Text style={styles.infoSubtitle} numberOfLines={1}>
                Asignada por {routine.assignedBy}
              </Text>
            </View>
            <View style={styles.proBadge}>
              <Text style={styles.proBadgeText} numberOfLines={1}>
                PRO
              </Text>
            </View>
          </View>
          
          <Text style={styles.infoDescription} numberOfLines={4}>
            {routine.description}
          </Text>
          
          <View style={styles.infoDetails}>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel} numberOfLines={1}>
                Fecha asignación:
              </Text>
              <Text style={styles.detailValue} numberOfLines={1}>
                {routine.assignmentDate}
              </Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel} numberOfLines={1}>
                Duración del plan:
              </Text>
              <Text style={styles.detailValue} numberOfLines={1}>
                7 días
              </Text>
            </View>
          </View>
        </View>

        {/* SEMANA INTERACTIVA */}
        <View style={styles.weekSection}>
          <Text style={styles.sectionTitle} numberOfLines={1}>
            Distribución Semanal
          </Text>
          <Text style={styles.sectionSubtitle} numberOfLines={1}>
            Toca cada día para ver detalles
          </Text>
          
          <View style={styles.daysContainer}>
            {Object.entries(routine.days).map(([dayKey, dayData]) => {
              const isCompleted = completedDays.includes(dayKey);
              const isExpanded = expandedDay === dayKey;
              const intensityColor = getIntensityColor(dayData.intensity);
              
              return (
                <TouchableOpacity
                  key={dayKey}
                  style={[
                    styles.dayCard,
                    isCompleted && styles.dayCardCompleted,
                    isExpanded && styles.dayCardExpanded,
                    { borderLeftColor: intensityColor }
                  ]}
                  onPress={() => toggleDayExpansion(dayKey)}
                  activeOpacity={0.7}
                >
                  <View style={styles.dayHeader}>
                    <View style={styles.dayLeft}>
                      <View style={[styles.dayIndicator, { backgroundColor: intensityColor }]} />
                      <View style={styles.dayTextContainer}>
                        <Text style={styles.dayName} numberOfLines={1}>
                          {getDayDisplayName(dayKey)}
                        </Text>
                        <Text style={styles.dayType} numberOfLines={1}>
                          {dayData.title}
                        </Text>
                      </View>
                    </View>
                    
                    <View style={styles.dayRight}>
                      <View style={[
                        styles.intensityBadge,
                        { backgroundColor: getIntensityBackground(dayData.intensity) }
                      ]}>
                        <Text style={[styles.intensityText, { color: intensityColor }]} numberOfLines={1}>
                          {dayData.intensity.toUpperCase()}
                        </Text>
                      </View>
                      
                      {isCompleted ? (
                        <View style={styles.completedIcon}>
                          <Text style={styles.checkmarkIcon}>✓</Text>
                        </View>
                      ) : (
                        <Text style={styles.chevronIcon}>
                          {isExpanded ? '▲' : '▼'}
                        </Text>
                      )}
                    </View>
                  </View>

                  {/* CONTENIDO EXPANDIDO */}
                  {isExpanded && !isCompleted && (
                    <View style={styles.expandedContent}>
                      <View style={styles.exerciseDetails}>
                        <Text style={styles.exercisesTitle} numberOfLines={1}>
                          Ejercicios del día:
                        </Text>
                        <Text style={styles.exercisesText} numberOfLines={6}>
                          {dayData.exercises}
                        </Text>
                        
                        <View style={styles.metricsContainer}>
                          <View style={styles.metric}>
                            <Text style={styles.metricLabel} numberOfLines={1}>
                              Duración
                            </Text>
                            <Text style={styles.metricValue} numberOfLines={1}>
                              {dayData.duration}
                            </Text>
                          </View>
                          <View style={styles.metric}>
                            <Text style={styles.metricLabel} numberOfLines={1}>
                              Calorías
                            </Text>
                            <Text style={styles.metricValue} numberOfLines={1}>
                              {dayData.calories}
                            </Text>
                          </View>
                          <View style={styles.metric}>
                            <Text style={styles.metricLabel} numberOfLines={1}>
                              Intensidad
                            </Text>
                            <Text style={styles.metricValue} numberOfLines={1}>
                              {dayData.intensity}
                            </Text>
                          </View>
                        </View>
                      </View>
                      
                      <TouchableOpacity 
                        style={styles.completeDayButton}
                        onPress={() => toggleDayCompletion(dayKey)}
                      >
                        <Text style={styles.completeDayButtonText} numberOfLines={1}>
                          Marcar como Completado
                        </Text>
                      </TouchableOpacity>
                    </View>
                  )}
                  
                  {/* ESTADO COMPLETADO */}
                  {isCompleted && (
                    <View style={styles.completedContent}>
                      <Text style={styles.completedMessage} numberOfLines={1}>
                        Día completado ✓
                      </Text>
                      <Text style={styles.completedDate} numberOfLines={1}>
                        Completado hoy
                      </Text>
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* INSTRUCCIONES */}
        <View style={styles.instructionsCard}>
          <Text style={styles.instructionsTitle} numberOfLines={1}>
            Instrucciones Importantes
          </Text>
          <View style={styles.instructionsList}>
            <View style={styles.instructionItemContainer}>
              <Text style={styles.instructionBullet}>•</Text>
              <Text style={styles.instructionItem} numberOfLines={2}>
                Realiza los ejercicios con la técnica correcta
              </Text>
            </View>
            <View style={styles.instructionItemContainer}>
              <Text style={styles.instructionBullet}>•</Text>
              <Text style={styles.instructionItem} numberOfLines={2}>
                Mantén una hidratación adecuada durante el ejercicio
              </Text>
            </View>
            <View style={styles.instructionItemContainer}>
              <Text style={styles.instructionBullet}>•</Text>
              <Text style={styles.instructionItem} numberOfLines={2}>
                Escucha a tu cuerpo y no forces el dolor
              </Text>
            </View>
            <View style={styles.instructionItemContainer}>
              <Text style={styles.instructionBullet}>•</Text>
              <Text style={styles.instructionItem} numberOfLines={2}>
                Consulta con tu nutriólogo antes de modificar la rutina
              </Text>
            </View>
            <View style={styles.instructionItemContainer}>
              <Text style={styles.instructionBullet}>•</Text>
              <Text style={styles.instructionItem} numberOfLines={2}>
                Combina con tu plan nutricional para mejores resultados
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.spacer} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  scrollContent: {
    paddingBottom: 20,
  },
  // HEADER
  header: {
    backgroundColor: colors.primary,
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
    marginBottom: 5,
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.white,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '500',
  },
  // SCROLLVIEW
  scrollView: {
    flex: 1,
  },
  // ESTADOS
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    paddingHorizontal: 40,
  },
  loadingTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginTop: 20,
    marginBottom: 8,
    textAlign: 'center',
  },
  loadingSubtitle: {
    fontSize: 14,
    color: colors.gray,
    textAlign: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    backgroundColor: '#f8fafc',
  },
  emptyIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  emptyIconText: {
    fontSize: 36,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 12,
    textAlign: 'center',
  },
  emptyDescription: {
    fontSize: 14,
    color: colors.gray,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
    paddingHorizontal: 10,
  },
  // PROGRESO
  progressCard: {
    backgroundColor: colors.white,
    padding: 20,
    borderRadius: 20,
    marginTop: 16,
    marginHorizontal: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    flex: 1,
    marginRight: 10,
  },
  progressBadge: {
    backgroundColor: colors.success + '15',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    minWidth: 50,
    alignItems: 'center',
  },
  progressBadgeText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.success,
  },
  progressBarContainer: {
    marginBottom: 8,
  },
  progressBarBackground: {
    height: 8,
    backgroundColor: '#f1f5f9',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: colors.success,
    borderRadius: 4,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
  },
  // INFO CARD
  infoCard: {
    backgroundColor: colors.white,
    padding: 20,
    borderRadius: 20,
    marginHorizontal: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  infoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  infoTitleContainer: {
    flex: 1,
    marginRight: 10,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  infoSubtitle: {
    fontSize: 13,
    color: colors.gray,
    fontWeight: '500',
  },
  proBadge: {
    backgroundColor: colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    minWidth: 40,
    alignItems: 'center',
  },
  proBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: colors.white,
    letterSpacing: 0.5,
  },
  infoDescription: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
    marginBottom: 16,
  },
  infoDetails: {
    backgroundColor: '#f8fafc',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  detailItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
  },
  detailLabel: {
    fontSize: 13,
    color: '#64748b',
    fontWeight: '500',
    flex: 1,
    marginRight: 10,
  },
  detailValue: {
    fontSize: 13,
    color: colors.text,
    fontWeight: '600',
    flex: 1,
    textAlign: 'right',
  },
  // SEMANA
  weekSection: {
    marginHorizontal: 16,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 6,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: colors.gray,
    marginBottom: 16,
    fontWeight: '500',
  },
  daysContainer: {
    gap: 10,
  },
  // DAY CARD
  dayCard: {
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 16,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  dayCardCompleted: {
    backgroundColor: '#f0fdf4',
    borderLeftColor: colors.success,
  },
  dayCardExpanded: {
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  dayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dayLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 10,
  },
  dayIndicator: {
    width: 3,
    height: 32,
    borderRadius: 1.5,
    marginRight: 10,
  },
  dayTextContainer: {
    flex: 1,
  },
  dayName: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 2,
  },
  dayType: {
    fontSize: 12,
    color: colors.gray,
    fontWeight: '500',
  },
  dayRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  intensityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    minWidth: 50,
    alignItems: 'center',
  },
  intensityText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  completedIcon: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.success + '20',
    borderRadius: 12,
  },
  checkmarkIcon: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.success,
  },
  chevronIcon: {
    fontSize: 12,
    color: colors.gray,
    fontWeight: 'bold',
  },
  // CONTENIDO EXPANDIDO
  expandedContent: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  exerciseDetails: {
    marginBottom: 16,
  },
  exercisesTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  exercisesText: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 18,
    marginBottom: 16,
  },
  metricsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#f8fafc',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    marginBottom: 4,
  },
  metric: {
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: 4,
  },
  metricLabel: {
    fontSize: 11,
    color: '#64748b',
    fontWeight: '500',
    marginBottom: 4,
    textAlign: 'center',
  },
  metricValue: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.text,
    textAlign: 'center',
  },
  completeDayButton: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  completeDayButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '700',
  },
  // CONTENIDO COMPLETADO
  completedContent: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#dcfce7',
  },
  completedMessage: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.success,
    marginBottom: 4,
  },
  completedDate: {
    fontSize: 12,
    color: '#86efac',
    fontWeight: '500',
  },
  // INSTRUCCIONES
  instructionsCard: {
    backgroundColor: '#f0f9ff',
    padding: 20,
    borderRadius: 20,
    marginHorizontal: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#e0f2fe',
  },
  instructionsTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0369a1',
    marginBottom: 12,
  },
  instructionsList: {
    gap: 8,
  },
  instructionItemContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  instructionBullet: {
    fontSize: 14,
    color: '#0369a1',
    marginRight: 8,
    marginTop: 1,
  },
  instructionItem: {
    fontSize: 13,
    color: '#0369a1',
    lineHeight: 18,
    fontWeight: '500',
    flex: 1,
  },
  // BOTONES
  primaryButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 14,
    marginBottom: 12,
    width: '100%',
    maxWidth: 280,
    alignItems: 'center',
  },
  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: colors.primary,
    width: '100%',
    maxWidth: 280,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  spacer: {
    height: 20,
  },
});