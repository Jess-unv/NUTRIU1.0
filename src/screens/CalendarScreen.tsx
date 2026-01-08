import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, Modal, Image } from 'react-native';
import { colors } from '../styles/colors';

export default function CalendarScreen({ navigation, route }: any) {
  const { doctorName } = route.params;
  const [selectedDate, setSelectedDate] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);
  
  const october2025 = {
    month: 'Octubre',
    year: '2025',
    days: 31,
    startDay: 3
  };

  // Días ya ocupados (simulados)
  const occupiedDays = [2, 3, 8, 15, 22, 25, 29];
  
  const daysOfWeek = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  
  const generateCalendarDays = () => {
    const days = [];
    
    for (let i = 0; i < october2025.startDay; i++) {
      days.push({ day: '', empty: true, occupied: false });
    }
    
    for (let i = 1; i <= october2025.days; i++) {
      days.push({ 
        day: i, 
        empty: false, 
        occupied: occupiedDays.includes(i)
      });
    }
    
    return days;
  };

  const scheduleAppointment = () => {
    if (!selectedDate) {
      Alert.alert('Error', 'Por favor selecciona una fecha');
      return;
    }

    setShowConfirmation(true);
  };

  const confirmAppointment = () => {
    setShowConfirmation(false);
    setTimeout(() => {
      navigation.navigate('Dashboard');
    }, 500);
  };

  const calendarDays = generateCalendarDays();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Selecciona una Fecha</Text>
      <Text style={styles.doctorText}>Doctor: {doctorName}</Text>
      <Text style={styles.monthText}>Octubre 2025</Text>

      <View style={styles.weekDaysContainer}>
        {daysOfWeek.map((day) => (
          <Text key={day} style={styles.weekDayText}>{day}</Text>
        ))}
      </View>

      <ScrollView style={styles.calendarContainer}>
        <View style={styles.calendarGrid}>
          {calendarDays.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.dayButton,
                item.empty && styles.emptyDay,
                item.occupied && styles.occupiedDay,
                selectedDate === item.day.toString() && styles.selectedDay
              ]}
              onPress={() => !item.empty && !item.occupied && setSelectedDate(item.day.toString())}
              disabled={item.empty || item.occupied}
            >
              <Text style={[
                styles.dayText,
                item.occupied && styles.occupiedDayText,
                selectedDate === item.day.toString() && styles.selectedDayText
              ]}>
                {item.day}
              </Text>
              {item.occupied && <View style={styles.occupiedIndicator} />}
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {selectedDate && (
        <Text style={styles.selectedDateText}>
          Fecha seleccionada: {selectedDate} de Octubre 2025
        </Text>
      )}

      <TouchableOpacity 
        style={[
          styles.scheduleButton,
          !selectedDate && styles.disabledButton
        ]}
        onPress={scheduleAppointment}
        disabled={!selectedDate}
      >
        <Text style={styles.scheduleButtonText}>Agendar Cita</Text>
      </TouchableOpacity>

      {/* Modal de confirmación mejorado */}
      <Modal
        visible={showConfirmation}
        transparent={true}
        animationType="fade"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Image 
              source={require('../../assets/manzysabio.png')} 
              style={styles.modalImage}
              resizeMode="contain"
            />
            <Text style={styles.modalTitle}>¡Cita Agendada!</Text>
            <Text style={styles.modalText}>
              Cita agendada con {doctorName} para el {selectedDate} de Octubre 2025
            </Text>
            <Text style={styles.modalSubtext}>
              Recibirás un recordatorio un día antes de tu cita
            </Text>
            <TouchableOpacity 
              style={styles.modalButton}
              onPress={confirmAppointment}
            >
              <Text style={styles.modalButtonText}>Aceptar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
    marginBottom: 10,
    textAlign: 'center',
  },
  doctorText: {
    fontSize: 16,
    color: colors.text,
    marginBottom: 5,
    textAlign: 'center',
  },
  monthText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 20,
    textAlign: 'center',
  },
  weekDaysContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  weekDayText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.text,
    width: 40,
    textAlign: 'center',
  },
  calendarContainer: {
    maxHeight: 400,
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
  },
  dayButton: {
    width: '14.28%',
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 2,
  },
  emptyDay: {
    backgroundColor: 'transparent',
  },
  occupiedDay: {
    opacity: 0.5,
  },
  selectedDay: {
    backgroundColor: colors.primary,
    borderRadius: 25,
  },
  dayText: {
    fontSize: 16,
    color: colors.text,
  },
  occupiedDayText: {
    color: colors.gray,
    textDecorationLine: 'line-through',
  },
  selectedDayText: {
    color: colors.white,
    fontWeight: 'bold',
  },
  occupiedIndicator: {
    position: 'absolute',
    top: 5,
    right: 5,
    width: 6,
    height: 6,
    backgroundColor: colors.error,
    borderRadius: 3,
  },
  selectedDateText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
    textAlign: 'center',
    marginVertical: 15,
  },
  scheduleButton: {
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  disabledButton: {
    backgroundColor: colors.gray,
    opacity: 0.6,
  },
  scheduleButtonText: {
    color: colors.white,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
  },
  // Estilos del modal mejorado
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    width: '90%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  modalImage: {
    width: 80,
    height: 80,
    marginBottom: 15,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 10,
    textAlign: 'center',
  },
  modalText: {
    fontSize: 16,
    color: colors.text,
    textAlign: 'center',
    marginBottom: 5,
    lineHeight: 22,
  },
  modalSubtext: {
    fontSize: 14,
    color: colors.gray,
    textAlign: 'center',
    marginBottom: 20,
    fontStyle: 'italic',
  },
  modalButton: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
    minWidth: 120,
  },
  modalButtonText: {
    color: colors.white,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },
});