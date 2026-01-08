import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { colors } from '../styles/colors';

export default function ScheduleScreen({ navigation }: any) {
  const doctors = [
    { id: '1', name: 'Dr. Carlos Rodríguez', specialty: 'Nutriólogo General' },
    { id: '2', name: 'Dra. Ana García', specialty: 'Nutrióloga Deportiva' },
    { id: '3', name: 'Dr. Miguel Torres', specialty: 'Especialista en Nutrición Clínica' },
    { id: '4', name: 'Dra. Laura Martínez', specialty: 'Nutrióloga Pediátrica' },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Selecciona tu Nutriólogo</Text>
      <Text style={styles.subtitle}>Elige el especialista para tu cita</Text>

      {doctors.map((doctor) => (
        <TouchableOpacity
          key={doctor.id}
          style={styles.doctorCard}
          onPress={() => navigation.navigate('Calendar', { doctorName: doctor.name })}
        >
          <View style={styles.doctorInfo}>
            <Text style={styles.doctorName}>{doctor.name}</Text>
            <Text style={styles.doctorSpecialty}>{doctor.specialty}</Text>
          </View>
          <Text style={styles.arrow}>{'>'}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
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
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: colors.text,
    marginBottom: 30,
    textAlign: 'center',
  },
  doctorCard: {
    backgroundColor: colors.white,
    padding: 20,
    borderRadius: 10,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  doctorInfo: {
    flex: 1,
  },
  doctorName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 5,
  },
  doctorSpecialty: {
    fontSize: 14,
    color: colors.secondary,
  },
  arrow: {
    fontSize: 20,
    color: colors.primary,
    fontWeight: 'bold',
  },
});