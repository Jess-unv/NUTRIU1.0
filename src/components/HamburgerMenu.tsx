import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  I18nManager,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../styles/colors';

const { width } = Dimensions.get('window');

interface HamburgerMenuProps {
  isVisible: boolean;
  onClose: () => void;
  navigation: any;
}

export default function HamburgerMenu({ isVisible, onClose, navigation }: HamburgerMenuProps) {
  const slideAnim = React.useRef(new Animated.Value(-width)).current;
  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  const scaleAnim = React.useRef(new Animated.Value(0.9)).current;
  
  // Crear refs para las animaciones de cada item ANTES del map
  const itemAnims = React.useRef(
    Array.from({ length: 6 }, () => new Animated.Value(0))
  ).current;

  React.useEffect(() => {
    if (isVisible) {
      // Animación de entrada
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
      ]).start();

      // Animar items del menú con delays escalonados
      itemAnims.forEach((anim, index) => {
        Animated.timing(anim, {
          toValue: 1,
          duration: 400,
          delay: 100 + (index * 60),
          useNativeDriver: true,
        }).start();
      });
    } else {
      // Animación de salida
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: -width,
          duration: 350,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 0.9,
          duration: 350,
          useNativeDriver: true,
        }),
      ]).start();

      // Resetear animaciones de items
      itemAnims.forEach(anim => {
        anim.setValue(0);
      });
    }
  }, [isVisible]);

  const handleProfile = () => {
    animateClose();
    setTimeout(() => navigation.navigate('Profile'), 300);
  };

  const handleLogout = () => {
    animateClose();
    setTimeout(() => navigation.navigate('Login'), 300);
  };

  const handleMenuNavigation = (screenName: string) => {
    animateClose();
    setTimeout(() => navigation.navigate(screenName), 300);
  };

  const animateClose = () => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: -width,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 0.9,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onClose();
    });
  };

  const menuItems = [
    {
      icon: 'person-outline',
      name: 'Perfil',
      action: handleProfile,
      color: colors.primary
    },
    {
      icon: 'trophy-outline',
      name: 'Mis Puntos',
      action: () => handleMenuNavigation('Points'),
      color: '#FF6B35'
    },
    {
      icon: 'calendar-outline',
      name: 'Agendar Cita',
      action: () => handleMenuNavigation('Schedule'),
      color: colors.warning
    },
    {
      icon: 'restaurant-outline',
      name: 'Mis Dietas',
      action: () => handleMenuNavigation('MyDiet'),
      color: colors.secondary
    },
    {
      icon: 'barbell-outline',
      name: 'Mis Rutinas',
      action: () => handleMenuNavigation('MyRoutines'),
      color: colors.info
    },
    {
      icon: 'nutrition-outline',
      name: 'Registrar Alimentos',
      action: () => handleMenuNavigation('FoodTracking'),
      color: colors.success
    },
  ];

  if (!isVisible) return null;

  return (
    <>
      <Animated.View 
        style={[
          styles.overlay, 
          { 
            opacity: fadeAnim 
          }
        ]}
      >
        <TouchableOpacity 
          style={styles.overlayTouchable} 
          activeOpacity={1} 
          onPress={animateClose}
        />
      </Animated.View>
      
      <Animated.View 
        style={[
          styles.menuContainer,
          {
            transform: [
              { translateX: slideAnim },
              { scale: scaleAnim }
            ]
          }
        ]}
      >
        {/* Header del menú con gradiente */}
        <Animated.View 
          style={[
            styles.menuHeader,
            {
              opacity: fadeAnim,
              transform: [{
                translateY: fadeAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [-50, 0]
                })
              }]
            }
          ]}
        >
          <View style={styles.headerContent}>
            <View style={styles.logoContainer}>
              <Text style={styles.logoText}>Nutri</Text>
              <Text style={styles.logoTextCare}>Care</Text>
            </View>
            <Text style={styles.menuSubtitle}>Tu salud en tus manos</Text>
          </View>
          <TouchableOpacity style={styles.closeButton} onPress={animateClose}>
            <Ionicons name="close" size={28} color={colors.white} />
          </TouchableOpacity>
        </Animated.View>

        {/* Sección de usuario */}
        <Animated.View 
          style={[
            styles.userSection,
            {
              opacity: fadeAnim,
              transform: [{
                translateY: fadeAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [30, 0]
                })
              }]
            }
          ]}
        >
          <View style={styles.userInfo}>
            <Text style={styles.userName}>Bienvenido</Text>
            <Text style={styles.userEmail}>Usuario NutriCare</Text>
          </View>
        </Animated.View>

        {/* Opciones del menú */}
        <View style={styles.menuItems}>
          {menuItems.map((item, index) => (
            <Animated.View
              key={index}
              style={{
                opacity: itemAnims[index],
                transform: [{
                  translateX: itemAnims[index].interpolate({
                    inputRange: [0, 1],
                    outputRange: [-50, 0]
                  })
                }]
              }}
            >
              <TouchableOpacity 
                style={styles.menuItem} 
                onPress={item.action}
              >
                <View style={[styles.iconContainer, { backgroundColor: item.color }]}>
                  <Ionicons name={item.icon} size={22} color={colors.white} />
                </View>
                <Text style={styles.menuItemText}>{item.name}</Text>
                <Ionicons 
                  name={I18nManager.isRTL ? "chevron-back" : "chevron-forward"} 
                  size={20} 
                  color={colors.gray} 
                  style={styles.chevron}
                />
              </TouchableOpacity>
            </Animated.View>
          ))}
        </View>

        {/* Footer del menú con botón de cerrar sesión */}
        <Animated.View 
          style={[
            styles.menuFooter,
            {
              opacity: fadeAnim,
              transform: [{
                translateY: fadeAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [50, 0]
                })
              }]
            }
          ]}
        >
          <TouchableOpacity 
            style={styles.logoutButton} 
            onPress={handleLogout}
          >
            <View style={styles.logoutIconContainer}>
              <Ionicons name="log-out-outline" size={22} color={colors.white} />
            </View>
            <Text style={styles.logoutText}>Cerrar Sesión</Text>
          </TouchableOpacity>
          
          <View style={styles.footerInfo}>
            <Text style={styles.footerText}>NutriCare v1.0</Text>
            <Text style={styles.footerText}>© 2025 Todos los derechos reservados</Text>
          </View>
        </Animated.View>
      </Animated.View>
    </>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    zIndex: 999,
  },
  overlayTouchable: {
    width: '100%',
    height: '100%',
  },
  menuContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: width * 0.82,
    height: '100%',
    backgroundColor: colors.white,
    zIndex: 1000,
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 20,
  },
  menuHeader: {
    backgroundColor: colors.primary,
    paddingHorizontal: 25,
    paddingTop: 60,
    paddingBottom: 25,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerContent: {
    flex: 1,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  logoText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.white,
  },
  logoTextCare: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#A8E6CF',
  },
  menuSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '500',
  },
  closeButton: {
    padding: 5,
    marginTop: -5,
  },
  userSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 25,
    paddingVertical: 20,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    justifyContent: 'center',
  },
  userInfo: {
    alignItems: 'center',
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 2,
    textAlign: 'center',
  },
  userEmail: {
    fontSize: 14,
    color: colors.gray,
    textAlign: 'center',
  },
  menuItems: {
    flex: 1,
    paddingVertical: 10,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 25,
    marginHorizontal: 10,
    marginVertical: 3,
    borderRadius: 12,
    backgroundColor: colors.white,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  menuItemText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    flex: 1,
  },
  chevron: {
    opacity: 0.6,
  },
  menuFooter: {
    paddingHorizontal: 25,
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    backgroundColor: '#fafafa',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 15,
    backgroundColor: '#FF6B6B',
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: '#FF6B6B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  logoutIconContainer: {
    marginRight: 12,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.white,
    flex: 1,
    textAlign: 'center',
  },
  footerInfo: {
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: colors.gray,
    textAlign: 'center',
    marginBottom: 2,
  },
});