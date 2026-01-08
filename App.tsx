import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { TouchableOpacity, Image, View, StyleSheet } from 'react-native';
import { PointsProvider } from './src/context/PointsContext';
import { ProfileImageProvider, useProfileImage } from './src/context/ProfileImageContext';
import LoginScreen from './src/screens/LoginScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import PointsScreen from './src/screens/PointsScreen';
import ScheduleScreen from './src/screens/ScheduleScreen';
import CalendarScreen from './src/screens/CalendarScreen';
import MyDietScreen from './src/screens/MyDietScreen';
import MyRoutinesScreen from './src/screens/MyRoutinesScreen';
import CaloriesScreen from './src/screens/CaloriesScreen';
import FoodTrackingScreen from './src/screens/FoodTrackingScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import PhotoSelectionScreen from './src/screens/PhotoSelectionScreen';

const Stack = createStackNavigator();

// Componente para el logo de perfil en el header que usa la foto del usuario
const ProfileHeaderButton = ({ navigation }: any) => {
  const { profileImage } = useProfileImage();

  const getImageSource = (imageName: string) => {
    const imageMap: {[key: string]: any} = {
      'usu.webp': require('./assets/usu.webp'),
      'manzy.png': require('./assets/manzy.png'),
      'manzyasustao.png': require('./assets/manzyasustao.png'),
      'manzyfeli.png': require('./assets/manzyfeli.png'),
      'manzyfete.png': require('./assets/manzyfete.png'),
      'manzyfoto.png': require('./assets/manzyfoto.png'),
      'manzysabio.png': require('./assets/manzysabio.png'),
      'manzysaluda.png': require('./assets/manzysaluda.png'),
      'manzysorprendido.png': require('./assets/manzysorprendido.png'),
      'manzytite.png': require('./assets/manzytite.png'),
      'manzyhalo1.png': require('./assets/manzyhalo1.png'),
      'manzyhalo2.png': require('./assets/manzyhalo2.png'),
      'manzyhalo3.png': require('./assets/manzyhalo3.png'),
      'manzyhalo4.png': require('./assets/manzyhalo4.png'),
      'manzyhalo5.png': require('./assets/manzyhalo5.png'),
      'manzyhalo6.png': require('./assets/manzyhalo6.png'),
    };
    return imageMap[imageName] || require('./assets/usu.webp');
  };

  return (
    <TouchableOpacity 
      onPress={() => navigation.navigate('Profile')}
      style={{ marginRight: 15 }}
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
  );
};

// Componente wrapper para las pantallas que necesitan el contexto
const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Login"
        screenOptions={({ navigation }) => ({
          headerStyle: { backgroundColor: '#2E8B57' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
          headerTitleAlign: 'center',
          headerRight: () => <ProfileHeaderButton navigation={navigation} />,
        })}
      >
        {/* Pantalla de Login */}
        <Stack.Screen 
          name="Login" 
          component={LoginScreen}
          options={{
            headerShown: false,
          }}
        />
        
        {/* Dashboard - OCULTAR HEADER NATIVO */}
        <Stack.Screen 
          name="Dashboard" 
          component={DashboardScreen}
          options={{
            headerShown: false,
          }}
        />
        
        {/* Otras pantallas mantienen su header nativo con la foto del usuario */}
        <Stack.Screen 
          name="Points" 
          component={PointsScreen} 
          options={{ title: 'Mis Puntos' }} 
        />
        <Stack.Screen 
          name="Schedule" 
          component={ScheduleScreen} 
          options={{ title: 'Agendar Cita' }} 
        />
        <Stack.Screen 
          name="Calendar" 
          component={CalendarScreen} 
          options={{ title: 'Calendario' }} 
        />
        <Stack.Screen 
          name="MyDiet" 
          component={MyDietScreen} 
          options={{ title: 'Mis Dietas' }} 
        />
        <Stack.Screen 
          name="MyRoutines" 
          component={MyRoutinesScreen} 
          options={{ title: 'Mis Rutinas' }} 
        />
        <Stack.Screen 
          name="Calories" 
          component={CaloriesScreen} 
          options={{ title: 'Contador de Calorías' }} 
        />
        
        {/* Registrar Alimentos */}
        <Stack.Screen 
          name="FoodTracking" 
          component={FoodTrackingScreen} 
          options={{ title: 'Registrar Alimentos' }} 
        />

        {/* Perfil del Usuario */}
        <Stack.Screen 
          name="Profile" 
          component={ProfileScreen} 
          options={{ 
            title: 'Mi Perfil',
            headerRight: () => null,
          }} 
        />

        {/* Selección de Foto - SIN HEADER */}
        <Stack.Screen 
          name="PhotoSelection" 
          component={PhotoSelectionScreen} 
          options={{ 
            headerShown: false,
          }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

// Estilos para el App.tsx
const styles = StyleSheet.create({
  profileCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ffffff',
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
    borderColor: '#2E8B57',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  profileIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
  },
});

export default function App() {
  return (
    <PointsProvider>
      <ProfileImageProvider>
        <AppNavigator />
      </ProfileImageProvider>
    </PointsProvider>
  );
}