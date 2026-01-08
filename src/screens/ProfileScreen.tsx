import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { colors } from '../styles/colors';
import { usePoints } from '../context/PointsContext';
import { useProfileImage } from '../context/ProfileImageContext';

export default function ProfileScreen({ navigation }: any) {
  const { userPoints } = usePoints();
  const { profileImage, setProfileImage } = useProfileImage();
  
  const [user, setUser] = useState({
    name: 'Juanito Alcachofa',
    email: 'juanito.alcachofa@email.com',
    age: '28',
    weight: '70',
    height: '175',
    goal: 'Perder peso',
    allergies: 'Ninguna',
    profileImage: profileImage
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(user);

  // Sincronizar con el contexto cuando cambie
  useEffect(() => {
    setUser(prevUser => ({...prevUser, profileImage: profileImage}));
    setEditedUser(prevUser => ({...prevUser, profileImage: profileImage}));
  }, [profileImage]);

  const handleSave = () => {
    setUser(editedUser);
    setProfileImage(editedUser.profileImage);
    setIsEditing(false);
    Alert.alert('¡Perfil actualizado!', 'Tus datos se han guardado correctamente.');
  };

  const handleChangePhoto = () => {
    navigation.navigate('PhotoSelection', {
      currentPhoto: editedUser.profileImage,
      onPhotoSelected: (selectedPhoto: string) => {
        setEditedUser({...editedUser, profileImage: selectedPhoto});
        setProfileImage(selectedPhoto); // Actualizar contexto inmediatamente
      }
    });
  };

  // Obtener número de dietas asignadas (en este caso es 1)
  const assignedDiets = 1;
  // Obtener número de rutinas de gym asignadas (en este caso es 1)
  const assignedGymRoutines = 1;

  const stats = {
    totalPoints: userPoints,
    streak: 15,
    dietsAssigned: assignedDiets,
    gymRoutinesAssigned: assignedGymRoutines,
  };

  const calculateBMI = () => {
    const heightInMeters = parseInt(user.height) / 100;
    const bmi = parseInt(user.weight) / (heightInMeters * heightInMeters);
    return bmi.toFixed(1);
  };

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

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Foto de perfil e información básica */}
        <View style={styles.profileSection}>
          <View style={styles.profileImageContainer}>
            <Image 
              source={getImageSource(isEditing ? editedUser.profileImage : user.profileImage)} 
              style={styles.profileImage}
            />
            <TouchableOpacity 
              style={styles.cameraButton}
              onPress={handleChangePhoto}
            >
              <Image 
                source={require('../../assets/calendario.png')}
                style={styles.cameraIcon}
              />
            </TouchableOpacity>
          </View>
          <Text style={styles.userName}>{user.name}</Text>
          <Text style={styles.userEmail}>{user.email}</Text>
        </View>

        {/* Estadísticas rápidas */}
        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Mi Progreso</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{stats.totalPoints}</Text>
              <Text style={styles.statLabel}>Puntos</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{stats.streak}</Text>
              <Text style={styles.statLabel}>Días seguidos</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{stats.dietsAssigned}</Text>
              <Text style={styles.statLabel}>Dietas asignadas</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{stats.gymRoutinesAssigned}</Text>
              <Text style={styles.statLabel}>Rutinas de gym</Text>
            </View>
          </View>
        </View>

        {/* Información personal */}
        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>Información Personal</Text>
          
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Edad:</Text>
            {isEditing ? (
              <TextInput
                style={styles.textInput}
                value={editedUser.age}
                onChangeText={(text) => setEditedUser({...editedUser, age: text})}
                keyboardType="numeric"
              />
            ) : (
              <Text style={styles.infoValue}>{user.age} años</Text>
            )}
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Peso:</Text>
            {isEditing ? (
              <TextInput
                style={styles.textInput}
                value={editedUser.weight}
                onChangeText={(text) => setEditedUser({...editedUser, weight: text})}
                keyboardType="numeric"
              />
            ) : (
              <Text style={styles.infoValue}>{user.weight} kg</Text>
            )}
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Altura:</Text>
            {isEditing ? (
              <TextInput
                style={styles.textInput}
                value={editedUser.height}
                onChangeText={(text) => setEditedUser({...editedUser, height: text})}
                keyboardType="numeric"
              />
            ) : (
              <Text style={styles.infoValue}>{user.height} cm</Text>
            )}
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>IMC:</Text>
            <Text style={styles.infoValue}>{calculateBMI()}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Objetivo:</Text>
            {isEditing ? (
              <TextInput
                style={styles.textInput}
                value={editedUser.goal}
                onChangeText={(text) => setEditedUser({...editedUser, goal: text})}
              />
            ) : (
              <Text style={styles.infoValue}>{user.goal}</Text>
            )}
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Alergias:</Text>
            {isEditing ? (
              <TextInput
                style={styles.textInput}
                value={editedUser.allergies}
                onChangeText={(text) => setEditedUser({...editedUser, allergies: text})}
              />
            ) : (
              <Text style={styles.infoValue}>{user.allergies}</Text>
            )}
          </View>
        </View>

        {/* Información de progreso */}
        <View style={styles.progressInfoSection}>
          <Text style={styles.sectionTitle}>Mi Progreso de Puntos</Text>
          <View style={styles.progressCard}>
            <Text style={styles.progressTitle}>Puntos Acumulados</Text>
            <Text style={styles.pointsValue}>{userPoints} pts</Text>
            
            <View style={styles.progressBar}>
              <View 
                style={[
                  styles.progressFill,
                  { width: `${Math.min((userPoints / 1000) * 100, 100)}%` }
                ]} 
              />
            </View>
          </View>
        </View>

        {/* Botones de acción */}
        <View style={styles.actionsSection}>
          {isEditing ? (
            <View style={styles.buttonsContainer}>
              <TouchableOpacity 
                style={styles.cancelButton}
                onPress={() => {
                  setEditedUser(user);
                  setIsEditing(false);
                }}
              >
                <Text style={styles.cancelButtonText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.saveButtonText}>Guardar Cambios</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.buttonsContainer}>
             
              
            </View>
          )}
        </View>

        <View style={styles.spacer} />
      </ScrollView>
    </View>
  );
}

// ... (mantener los mismos estilos)


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  profileSection: {
    backgroundColor: colors.white,
    padding: 30,
    alignItems: 'center',
    marginBottom: 20,
  },
  profileImageContainer: {
    position: 'relative',
    marginBottom: 15,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  cameraButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: colors.primary,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.white,
  },
  cameraIcon: {
    width: 16,
    height: 16,
    tintColor: colors.white,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 5,
  },
  userEmail: {
    fontSize: 16,
    color: colors.secondary,
  },
  statsSection: {
    backgroundColor: colors.white,
    padding: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 15,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: colors.secondary,
    textAlign: 'center',
  },
  infoSection: {
    backgroundColor: colors.white,
    padding: 20,
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  infoLabel: {
    fontSize: 16,
    color: colors.text,
    fontWeight: '500',
    flex: 1,
  },
  infoValue: {
    fontSize: 16,
    color: colors.secondary,
    flex: 1,
    textAlign: 'right',
  },
  textInput: {
    fontSize: 16,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.gray,
    borderRadius: 8,
    padding: 8,
    flex: 1,
    textAlign: 'right',
  },
  progressInfoSection: {
    backgroundColor: colors.white,
    padding: 20,
    marginBottom: 20,
  },
  progressCard: {
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 10,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 5,
  },
  pointsValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 10,
  },
  progressBar: {
    height: 8,
    backgroundColor: colors.gray,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 4,
  },
  actionsSection: {
    padding: 20,
  },
  buttonsContainer: {
    gap: 10,
  },
  editButton: {
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  editButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  saveButton: {
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    flex: 1,
  },
  saveButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  cancelButton: {
    backgroundColor: '#6c757d',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    flex: 1,
  },
  cancelButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  viewTrophiesButton: {
    backgroundColor: colors.secondary,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  viewTrophiesText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  spacer: {
    height: 20,
  },
});