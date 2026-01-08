import React, { useState, useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Image, 
  TouchableOpacity, 
  ScrollView, 
  Animated,
  RefreshControl,
  Dimensions
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import HamburgerMenu from '../components/HamburgerMenu';
import { usePoints } from '../context/PointsContext';
import { useProfileImage } from '../context/ProfileImageContext';
import { colors } from '../styles/colors';

const { width: screenWidth } = Dimensions.get('window');

export default function DashboardScreen({ navigation }: any) {
  const { userPoints, todayPoints } = usePoints();
  const { profileImage } = useProfileImage();
  const [refreshing, setRefreshing] = useState(false);
  const [manzyMood, setManzyMood] = useState('saluda');
  const [currentTip, setCurrentTip] = useState('¡Bienvenido a NutriCare! Soy Manzy!.');
  const [menuVisible, setMenuVisible] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const bounceAnim = useRef(new Animated.Value(0)).current;

  // CALCULAR RANGO BASADO EN PUNTOS
  let userRank = "Plata";
  let nextRank = "Oro";
  let pointsToNextRank = 201 - userPoints;
  let progressPercentage = 0;

  if (userPoints <= 100) {
    userRank = "Cobre";
    nextRank = "Plata";
    pointsToNextRank = 101 - userPoints;
    progressPercentage = (userPoints / 100) * 100;
  } else if (userPoints <= 200) {
    userRank = "Plata";
    nextRank = "Oro";
    pointsToNextRank = 201 - userPoints;
    progressPercentage = ((userPoints - 100) / 100) * 100;
  } else {
    userRank = "Oro";
    nextRank = "Máximo";
    pointsToNextRank = 0;
    progressPercentage = 100;
  }

  // Función para obtener la imagen basada en el nombre
  const getImageSource = (imageName: string) => {
    const imageMap: {[key: string]: any} = {
      'usu.webp': require('../../assets/usu.webp'),
      'manzy.png': require('../../assets/manzy.png'),
      'manzyasustao.png': require('../../assets/manzyasustao.png'),
      'manzyfeli.png': require('../../assets/manzyfeli.png'),
      'manzyfete.png': require('../../assets/manzyfete.png'),
      'manzyfoto.png': require('../../assets/manzyfoto.png'),
      'manzysabio.png': require('../../assets/manzysabio.png'),
      'manzysaluda.png': require('../../assets/manzysaluda.png'),
      'manzysorprendido.png': require('../../assets/manzysorprendido.png'),
      'manzytite.png': require('../../assets/manzytite.png'),
      'manzyhalo1.png': require('../../assets/manzyhalo1.png'),
      'manzyhalo2.png': require('../../assets/manzyhalo2.png'),
      'manzyhalo3.png': require('../../assets/manzyhalo3.png'),
      'manzyhalo4.png': require('../../assets/manzyhalo4.png'),
      'manzyhalo5.png': require('../../assets/manzyhalo5.png'),
      'manzyhalo6.png': require('../../assets/manzyhalo6.png'),
    };
    return imageMap[imageName] || require('../../assets/usu.webp');
  };

  const nutritionTips = [
    "¡Toma 8 vasos de agua al día! ",
    "Incluye proteínas en cada comida ",
    "Las frutas son tu energía natural ",
    "No te saltes el desayuno ",
    "Camina 30 minutos cada día ",
    "Duerme 8 horas para mejor rendimiento ",
    "Verduras verdes = superpoderes ",
    "Controla las porciones de comida ",
    "Consume fibra diariamente ",
    "Evita alimentos procesados ",
    "Mantén horarios regulares ",
    "Incluye grasas saludables ",
    "Mastica bien los alimentos ",
    "Planifica tus comidas con tiempo ",
    "Escucha las señales de tu cuerpo ",
    "¡Registra tus alimentos para ganar puntos! ",
    `¡Excelente! Tienes ${userPoints} puntos `,
    `Hoy ganaste ${todayPoints} puntos `,
    "La hidratación es clave ",
    "Ejercicio + alimentación = éxito ",
    "Pequeños cambios, grandes resultados ",
    "Celebra cada logro ",
    "Tu salud es tu riqueza ",
    "Consistencia > perfección ",
    "¡Sigue así, vas muy bien! ",
    "Cada elección saludable cuenta ",
    "El progreso lleva tiempo ",
    "¡Tú puedes lograrlo! ",
    "Disfruta del proceso ",
    "Tu futuro te lo agradecerá "
  ];

  const changeRandomTip = () => {
    const randomIndex = Math.floor(Math.random() * nutritionTips.length);
    setCurrentTip(nutritionTips[randomIndex]);
  };

  useEffect(() => {
    // Animación de flotación constante para Manzy
    Animated.loop(
      Animated.sequence([
        Animated.timing(bounceAnim, {
          toValue: -8,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(bounceAnim, {
          toValue: 0,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    changeRandomTip();
    
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const handlePointsPress = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    setTimeout(() => {
      navigation.navigate('Points');
    }, 200);
  };

  const handleManzyInteraction = () => {
    if (!hasInteracted) {
      // Primera interacción: Cambiar a sabio y mostrar consejo
      setManzyMood('sabio');
      changeRandomTip();
      setHasInteracted(true);
    } else {
      // Interacciones posteriores: Cambiar a sabio y mostrar consejo
      setManzyMood('sabio');
      changeRandomTip();
      
      // Animación de rebote
      Animated.sequence([
        Animated.timing(bounceAnim, {
          toValue: -15,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(bounceAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    }
  };

  const getManzyImage = () => {
    switch (manzyMood) {
      case 'saluda': return require('../../assets/manzysaluda.png');
      case 'sabio': return require('../../assets/manzysabio.png');
      default: return require('../../assets/manzyfeli.png');
    }
  };

  const toggleMenu = () => {
    setMenuVisible(!menuVisible);
  };

  const getRankColor = () => {
    switch (userRank) {
      case 'Cobre': return '#CD7F32';
      case 'Plata': return '#C0C0C0';
      case 'Oro': return '#FFD700';
      default: return colors.primary;
    }
  };

  return (
    <View style={styles.container}>
      {/* Header con Menú Hamburguesa y Logo de Perfil */}
      <View style={styles.header}>
        <TouchableOpacity onPress={toggleMenu} style={styles.menuButton}>
          <Ionicons name="menu" size={28} color={colors.white} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Nutri</Text>
          <Text style={styles.headerTitleCare}>Care</Text>
        </View>
        <TouchableOpacity 
          onPress={() => navigation.navigate('Profile')}
          style={styles.profileButton}
        >
          <View style={styles.profileCircle}>
            <View style={styles.profileImageBorder}>
              <Image 
                source={getImageSource(profileImage)}
                style={styles.profileIcon}
              />
            </View>
          </View>
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.scrollView}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* MANZY COMO PROTAGONISTA - PRIMERA SECCIÓN */}
        <View style={styles.manzyHeroSection}>
          <TouchableOpacity onPress={handleManzyInteraction} activeOpacity={0.8}>
            <Animated.View style={[styles.speechBubbleContainer, { transform: [{ translateY: bounceAnim }] }]}>
              <View style={styles.speechBubble}>
                <Text style={styles.speechBubbleText} numberOfLines={2}>
                  {currentTip}
                </Text>
              </View>
              <View style={styles.speechBubbleArrow} />
            </Animated.View>
            
            <View style={styles.manzyContainer}>
              <Animated.Image 
                source={getManzyImage()} 
                style={[styles.manzyImage, { transform: [{ translateY: bounceAnim }] }]}
              />
              <Text style={styles.tapHintSmall}>
                {hasInteracted ? 'Tócame para un nuevo consejo' : 'Tócame para comenzar'}
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* SECCIÓN DE PUNTOS MEJORADA - SEGUNDA SECCIÓN */}
        <TouchableOpacity 
          style={styles.pointsSection}
          onPress={handlePointsPress}
          activeOpacity={0.7}
        >
          <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
            <View style={styles.pointsHeader}>
              <Text style={styles.pointsTitle}>TUS PUNTOS Y PROGRESO</Text>
              <Ionicons name="arrow-forward" size={20} color={colors.primary} />
            </View>
            
            <View style={styles.pointsMain}>
              <View style={styles.pointsValueContainer}>
                <Text style={styles.pointsValue}>{userPoints}</Text>
                <Text style={styles.pointsLabel}>puntos</Text>
              </View>
              
              <View style={styles.rankInfo}>
                <View style={[styles.rankBadge, { backgroundColor: getRankColor() }]}>
                  <Text style={styles.rankText}>{userRank}</Text>
                </View>
                <Text style={styles.rankDescription}>Rango actual</Text>
              </View>
            </View>

            {/* Barra de progreso */}
            <View style={styles.progressSection}>
              <View style={styles.progressHeader}>
                <Text style={styles.progressLabel}>Progreso a {nextRank}</Text>
                <Text style={styles.progressPercentage}>{Math.round(progressPercentage)}%</Text>
              </View>
              
              <View style={styles.progressBar}>
                <View 
                  style={[
                    styles.progressFill,
                    { width: `${progressPercentage}%`, backgroundColor: getRankColor() }
                  ]} 
                />
              </View>
              
              <View style={styles.progressInfo}>
                <Text style={styles.progressText}>
                  {pointsToNextRank > 0 
                    ? `Faltan ${pointsToNextRank} pts para ${nextRank}`
                    : '¡Has alcanzado el máximo rango! 🎉'
                  }
                </Text>
              </View>
            </View>

            {todayPoints > 0 && (
              <View style={styles.todayPointsContainer}>
                <Ionicons name="trending-up" size={16} color={colors.success} />
                <Text style={styles.todayPoints}>+{todayPoints} puntos hoy</Text>
              </View>
            )}
          </Animated.View>
        </TouchableOpacity>

        {/* SECCIÓN DE ACCIONES RÁPIDAS - TERCERA SECCIÓN */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.sectionTitle}>Acciones Rápidas</Text>
          <View style={styles.quickActionsGrid}>
            {/* Registrar Alimentos */}
            <TouchableOpacity 
              style={[styles.quickActionCard, { backgroundColor: colors.success }]}
              onPress={() => navigation.navigate('FoodTracking')}
            >
              <View style={styles.quickActionIcon}>
                <Ionicons name="nutrition-outline" size={40} color={colors.white} />
              </View>
              <Text style={styles.quickActionText}>Registrar Alimentos</Text>
              <Text style={styles.quickActionSubtext}>Gana puntos</Text>
            </TouchableOpacity>

            {/* Rutinas Gym */}
            <TouchableOpacity 
              style={[styles.quickActionCard, { backgroundColor: colors.info }]}
              onPress={() => navigation.navigate('MyRoutines')}
            >
              <View style={styles.quickActionIcon}>
                <Ionicons name="barbell-outline" size={40} color={colors.white} />
              </View>
              <Text style={styles.quickActionText}>Rutinas Gym</Text>
              <Text style={styles.quickActionSubtext}>Entrenamientos</Text>
            </TouchableOpacity>

            {/* Agendar Cita */}
            <TouchableOpacity 
              style={[styles.quickActionCard, { backgroundColor: colors.warning }]}
              onPress={() => navigation.navigate('Schedule')}
            >
              <View style={styles.quickActionIcon}>
                <Ionicons name="calendar-outline" size={40} color={colors.white} />
              </View>
              <Text style={styles.quickActionText}>Agendar Cita</Text>
              <Text style={styles.quickActionSubtext}>Nutricionista</Text>
            </TouchableOpacity>

            {/* Mis Dietas */}
            <TouchableOpacity 
              style={[styles.quickActionCard, { backgroundColor: colors.secondary }]}
              onPress={() => navigation.navigate('MyDiet')}
            >
              <View style={styles.quickActionIcon}>
                <Ionicons name="restaurant-outline" size={40} color={colors.white} />
              </View>
              <Text style={styles.quickActionText}>Mis Dietas</Text>
              <Text style={styles.quickActionSubtext}>Plan alimenticio</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* MENÚ HAMBURGUESA */}
      <HamburgerMenu 
        isVisible={menuVisible}
        onClose={toggleMenu}
        navigation={navigation}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 20,
    backgroundColor: colors.primary,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  menuButton: {
    padding: 8,
  },
  headerTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.white,
  },
  headerTitleCare: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.white,
    opacity: 0.9,
  },
  profileButton: {
    padding: 4,
  },
  profileCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  profileImageBorder: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    borderColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  profileIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
  },
  scrollView: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 15,
    marginLeft: 5,
  },
  // MANZY HERO SECTION
  manzyHeroSection: {
    backgroundColor: colors.white,
    paddingVertical: 30,
    margin: 16,
    marginTop: 20,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    alignItems: 'center',
  },
  speechBubbleContainer: {
    alignItems: 'center',
    marginBottom: 15,
    width: '80%',
  },
  speechBubble: {
    backgroundColor: '#E8F5E8',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#3CB371',
    width: '100%',
    minHeight: 70,
    justifyContent: 'center',
  },
  speechBubbleText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'center',
    lineHeight: 20,
  },
  speechBubbleArrow: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderTopWidth: 15,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: '#E8F5E8',
    marginTop: -1,
  },
  manzyContainer: {
    alignItems: 'center',
  },
  manzyImage: {
    width: 120,
    height: 120,
    resizeMode: 'contain',
  },
  tapHintSmall: {
    fontSize: 12,
    color: colors.gray,
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 10,
  },
  // PUNTOS SECTION MEJORADA
  pointsSection: {
    backgroundColor: colors.white,
    padding: 20,
    margin: 16,
    marginTop: 10,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    borderWidth: 2,
    borderColor: '#3CB371',
  },
  pointsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  pointsTitle: {
    fontSize: 16,
    color: colors.text,
    fontWeight: '600',
  },
  pointsMain: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  pointsValueContainer: {
    alignItems: 'flex-start',
    flex: 1,
  },
  pointsValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 4,
  },
  pointsLabel: {
    fontSize: 14,
    color: colors.gray,
    fontWeight: '500',
  },
  rankInfo: {
    alignItems: 'center',
  },
  rankBadge: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 6,
  },
  rankText: {
    fontSize: 14,
    color: colors.white,
    fontWeight: 'bold',
  },
  rankDescription: {
    fontSize: 12,
    color: colors.gray,
  },
  // PROGRESS SECTION
  progressSection: {
    marginBottom: 15,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '500',
  },
  progressPercentage: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: 'bold',
  },
  progressBar: {
    height: 8,
    backgroundColor: colors.grayLight,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressInfo: {
    alignItems: 'center',
  },
  progressText: {
    fontSize: 12,
    color: colors.gray,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  todayPointsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E8F5E8',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  todayPoints: {
    fontSize: 14,
    color: colors.success,
    fontWeight: 'bold',
    marginLeft: 6,
  },
  // QUICK ACTIONS SECTION
  quickActionsSection: {
    margin: 16,
    marginTop: 10,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionCard: {
    width: '48%',
    padding: 20,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
    alignItems: 'center',
  },
  quickActionIcon: {
    alignItems: 'center',
    marginBottom: 12,
  },
  quickActionText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.white,
    textAlign: 'center',
    marginBottom: 4,
  },
  quickActionSubtext: {
    fontSize: 11,
    color: colors.white,
    opacity: 0.9,
    textAlign: 'center',
  },
});