import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { colors } from '../styles/colors';
import { usePoints } from '../context/PointsContext'; // IMPORTAR

export default function PointsScreen() {
  const { userPoints } = usePoints(); // USAR PUNTOS REALES
  const [currentTrophyIndex, setCurrentTrophyIndex] = useState(1);

  const userData = {
    points: userPoints, // USAR PUNTOS DEL CONTEXTO
    trophies: [
      { 
        name: "Cobre", 
        image: require('../../assets/premiocobre.png'),
        pointsRequired: 100,
        achieved: userPoints >= 100,
        motivationalPhrase: "¡Buen inicio! Cada pequeño paso cuenta en tu camino hacia la salud."
      },
      { 
        name: "Plata", 
        image: require('../../assets/premioplata.png'),
        pointsRequired: 200,
        achieved: userPoints >= 200,
        motivationalPhrase: "¡Excelente progreso! Sigue así y alcanzarás tus metas."
      },
      { 
        name: "Oro", 
        image: require('../../assets/premiooro.png'),
        pointsRequired: 1000,
        achieved: userPoints >= 1000,
        motivationalPhrase: "¡Con determinación y constancia, llegarás a la cima!"
      }
    ]
  };

  // ... el resto del código permanece igual
  const navigateTrophy = (direction: 'prev' | 'next') => {
    if (direction === 'prev' && currentTrophyIndex > 0) {
      setCurrentTrophyIndex(currentTrophyIndex - 1);
    } else if (direction === 'next' && currentTrophyIndex < userData.trophies.length - 1) {
      setCurrentTrophyIndex(currentTrophyIndex + 1);
    }
  };

  const getProgressInfo = () => {
    const currentTrophy = userData.trophies[currentTrophyIndex];
    if (currentTrophy.achieved) {
      return {
        text: `Completado: ${currentTrophy.pointsRequired}/${currentTrophy.pointsRequired} puntos`,
        percentage: 100
      };
    } else {
      const pointsForThisTrophy = Math.min(userData.points, currentTrophy.pointsRequired);
      return {
        text: `Progreso: ${pointsForThisTrophy}/${currentTrophy.pointsRequired} puntos`,
        percentage: (pointsForThisTrophy / currentTrophy.pointsRequired) * 100
      };
    }
  };

  const currentTrophy = userData.trophies[currentTrophyIndex];
  const progressInfo = getProgressInfo();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mis Puntos y Logros</Text>
      
      <View style={styles.trophyNavigation}>
        <TouchableOpacity 
          style={styles.navButton}
          onPress={() => navigateTrophy('prev')}
          disabled={currentTrophyIndex === 0}
        >
          <Text style={[
            styles.navButtonText, 
            currentTrophyIndex === 0 && styles.disabledButton
          ]}>
            {'<'}
          </Text>
        </TouchableOpacity>

        <View style={styles.trophyContainer}>
          <Image 
            source={currentTrophy.image} 
            style={styles.trophyImage}
          />
          <Text style={styles.rankText}>Manzana de {currentTrophy.name}</Text>
          <Text style={styles.tapText}>Toca las flechas para ver otros trofeos</Text>
        </View>

        <TouchableOpacity 
          style={styles.navButton}
          onPress={() => navigateTrophy('next')}
          disabled={currentTrophyIndex === userData.trophies.length - 1}
        >
          <Text style={[
            styles.navButtonText, 
            currentTrophyIndex === userData.trophies.length - 1 && styles.disabledButton
          ]}>
            {'>'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.trophyInfo}>
        <Text style={styles.trophyStatus}>
          {currentTrophy.achieved ? 'Trofeo Obtenido' : 'Trofeo por Alcanzar'}
        </Text>
        
        {currentTrophy.achieved ? (
          <Text style={styles.pointsInfo}>
            Obtuviste este trofeo al alcanzar {currentTrophy.pointsRequired} puntos
          </Text>
        ) : (
          <Text style={styles.pointsInfo}>
            Necesitas {currentTrophy.pointsRequired - userData.points} puntos más para este trofeo
          </Text>
        )}

        <Text style={styles.motivationalPhrase}>
          "{currentTrophy.motivationalPhrase}"
        </Text>
      </View>

      <View style={styles.pointsContainer}>
        <Text style={styles.pointsLabel}>Tus Puntos Actuales</Text>
        <Text style={styles.pointsValue}>{userData.points} pts</Text>
      </View>

      <View style={styles.progressContainer}>
        <Text style={styles.progressText}>
          {progressInfo.text}
        </Text>
        <View style={styles.progressBar}>
          <View 
            style={[
              styles.progressFill,
              { width: `${progressInfo.percentage}%` }
            ]} 
          />
        </View>
      </View>

     
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: colors.background,
    marginTop: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 30,
    textAlign: 'center',
  },
  trophyNavigation: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  navButton: {
    padding: 15,
  },
  navButtonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
  },
  disabledButton: {
    color: colors.gray,
  },
  trophyContainer: {
    alignItems: 'center',
    flex: 1,
  },
  trophyImage: {
    width: 120,
    height: 120,
    resizeMode: 'contain',
  },
  rankText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
    marginTop: 10,
  },
  tapText: {
    fontSize: 12,
    color: colors.secondary,
    marginTop: 5,
    fontStyle: 'italic',
  },
  trophyInfo: {
    backgroundColor: colors.white,
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  trophyStatus: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 10,
    textAlign: 'center',
  },
  pointsInfo: {
    fontSize: 16,
    color: colors.text,
    marginBottom: 15,
    textAlign: 'center',
  },
  motivationalPhrase: {
    fontSize: 14,
    fontStyle: 'italic',
    color: colors.secondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  pointsContainer: {
    backgroundColor: colors.white,
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  pointsLabel: {
    fontSize: 16,
    color: colors.text,
  },
  pointsValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: colors.primary,
    marginTop: 5,
  },
  progressContainer: {
    backgroundColor: colors.white,
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  progressText: {
    fontSize: 14,
    color: colors.text,
    marginBottom: 10,
    textAlign: 'center',
  },
  progressBar: {
    height: 10,
    backgroundColor: colors.gray,
    borderRadius: 5,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 5,
  },
  nextTrophyInfo: {
    backgroundColor: '#E8F5E8',
    padding: 10,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: colors.secondary,
  },
  nextTrophyText: {
    fontSize: 12,
    color: colors.text,
    textAlign: 'center',
  },
});