import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Image, 
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput
} from 'react-native';
import { colors } from '../styles/colors';

export default function MyDietScreen() {
  const [diet, setDiet] = useState({
    title: 'Plan Nutricional Balanceado',
    assignedBy: 'Dr. Miguel Torres',
    assignmentDate: '20 de Noviembre, 2025',
    description: 'Programa alimenticio diseñado para optimizar tu salud y bienestar general.',
    meals: {
      desayuno: '2 huevos revueltos + 1 rebanada de pan integral + 1 taza de frutas frescas',
      almuerzo: 'Pechuga de pollo a la plancha (150g) + Ensalada verde mixta + 1/2 taza de arroz integral',
      comida: 'Salmón al horno (200g) + Brócoli al vapor + 1/2 camote asado',
      cena: 'Yogur griego natural + Almendras (20g) + 1 manzana verde',
      snacks: '1 puñado de nueces mixtas o 1 yogurt natural sin azúcar'
    }
  });

  const [showModificationModal, setShowModificationModal] = useState(false);
  const [selectedMeal, setSelectedMeal] = useState('');
  const [modificationReason, setModificationReason] = useState('');
  const [suggestedChange, setSuggestedChange] = useState('');
  const [showAlertModal, setShowAlertModal] = useState(false);
  const [alertType, setAlertType] = useState(''); // 'required' o 'success'
  const [alertMessage, setAlertMessage] = useState('');

  const showCustomAlert = (type, message) => {
    setAlertType(type);
    setAlertMessage(message);
    setShowAlertModal(true);
  };

  const handleModificationRequest = (mealType) => {
    setSelectedMeal(mealType);
    setModificationReason('');
    setSuggestedChange('');
    setShowModificationModal(true);
  };

  const submitModificationRequest = () => {
    if (!modificationReason.trim() || !suggestedChange.trim()) {
      showCustomAlert(
        'required',
        'Por favor completa ambos campos para enviar tu solicitud.'
      );
      return;
    }

    // Aquí se enviaría la solicitud al backend/nutriólogo
    console.log('Solicitud enviada:', {
      meal: selectedMeal,
      reason: modificationReason,
      suggestion: suggestedChange
    });

    setShowModificationModal(false);
    showCustomAlert(
      'success',
      'Tu solicitud de modificación ha sido enviada a tu nutriólogo. Recibirás una respuesta en un plazo de 24-48 horas.'
    );
  };

  const getMealDisplayName = (mealType) => {
    const names = {
      desayuno: 'Desayuno',
      almuerzo: 'Almuerzo',
      comida: 'Comida',
      cena: 'Cena',
      snacks: 'Snacks'
    };
    return names[mealType] || mealType;
  };

  return (
    <View style={styles.container}>
      {/* Header con Manzy */}
      <View style={styles.header}>
        <Image 
          source={require('../../assets/manzy.png')} 
          style={styles.manzyImage}
        />
        <Text style={styles.title}>Plan Nutricional</Text>
      </View>
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Información de la dieta asignada */}
        <View style={styles.assignmentCard}>
          <View style={styles.assignmentHeader}>
            <Text style={styles.assignmentTitle}>Dieta Asignada</Text>
            <View style={styles.professionalBadge}>
              <Text style={styles.badgeText}>PROFESIONAL</Text>
            </View>
          </View>
          
          <View style={styles.assignmentDetails}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Fecha de asignación:</Text>
              <Text style={styles.detailValue}>{diet.assignmentDate}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Nutriólogo asignado:</Text>
              <Text style={styles.detailValue}>{diet.assignedBy}</Text>
            </View>
          </View>
          
          <Text style={styles.descriptionText}>{diet.description}</Text>
        </View>

        {/* Comidas de la dieta */}
        <View style={styles.mealsSection}>
          <Text style={styles.sectionTitle}>Distribución Diaria</Text>
          
          <View style={styles.mealsGrid}>
            {Object.entries(diet.meals).map(([mealType, mealDescription]) => (
              <View key={mealType} style={[styles.mealCard, styles[`${mealType}Card`]]}>
                <View style={styles.mealHeader}>
                  <Text style={styles.mealTime}>{getMealDisplayName(mealType)}</Text>
                  <View style={styles.timeBadge}>
                    <Text style={styles.timeText}>
                      {mealType === 'desayuno' ? '7:00-8:00 AM' :
                       mealType === 'almuerzo' ? '10:30-11:30 AM' :
                       mealType === 'comida' ? '2:00-3:00 PM' :
                       mealType === 'cena' ? '7:00-8:00 PM' : 'Entre comidas'}
                    </Text>
                  </View>
                </View>
                <Text style={styles.mealDescription}>{mealDescription}</Text>
                
                <TouchableOpacity 
                  style={styles.modifyButton}
                  onPress={() => handleModificationRequest(mealType)}
                >
                  <Text style={styles.modifyButtonText}>Solicitar Modificación</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>

        {/* Información importante */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Proceso de Modificaciones</Text>
          <Text style={styles.infoText}>
            • Todas las modificaciones requieren aprobación del nutriólogo{'\n'}
            • Las solicitudes se revisan en 24-48 horas{'\n'}
            • Se consideran alergias, preferencias y necesidades médicas{'\n'}
            • Mantén la comunicación con tu profesional de salud
          </Text>
        </View>

        {/* Espacio al final */}
        <View style={styles.spacer} />
      </ScrollView>

      {/* Modal para solicitar modificación */}
      <Modal
        visible={showModificationModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowModificationModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              Solicitar Modificación - {getMealDisplayName(selectedMeal)}
            </Text>
            
            <Text style={styles.modalSubtitle}>
              Describe por qué necesitas modificar esta comida:
            </Text>
            
            <TextInput
              style={[styles.textInput, styles.reasonInput]}
              placeholder="Ej: Alergia a las almendras, preferencia vegetariana, intolerancia alimentaria..."
              value={modificationReason}
              onChangeText={setModificationReason}
              multiline={true}
              numberOfLines={3}
              textAlignVertical="top"
            />

            <Text style={styles.modalSubtitle}>
              Sugerencia de cambio (opcional):
            </Text>
            
            <TextInput
              style={[styles.textInput, styles.suggestionInput]}
              placeholder="Ej: Reemplazar almendras por nueces, cambiar pollo por tofu..."
              value={suggestedChange}
              onChangeText={setSuggestedChange}
              multiline={true}
              numberOfLines={2}
              textAlignVertical="top"
            />

            <Text style={styles.modalNote}>
              Tu nutriólogo revisará esta solicitud y te enviará una versión aprobada.
            </Text>
            
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setShowModificationModal(false)}
              >
                <Text style={styles.cancelButtonText}>Cancelar</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.modalButton, styles.submitButton]}
                onPress={submitModificationRequest}
              >
                <Text style={styles.submitButtonText}>Enviar Solicitud</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Modal personalizado para alertas */}
      <Modal
        visible={showAlertModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowAlertModal(false)}
      >
        <View style={styles.alertOverlay}>
          <View style={[
            styles.alertContent,
            alertType === 'required' ? styles.requiredAlert : styles.successAlert
          ]}>
            <Image 
              source={alertType === 'required' 
                ? require('../../assets/manzyasustao.png')
                : require('../../assets/manzysabio.png')
              } 
              style={styles.alertImage}
            />
            
            <Text style={[
              styles.alertTitle,
              alertType === 'required' ? styles.requiredTitle : styles.successTitle
            ]}>
              {alertType === 'required' ? 'Campos Requeridos' : '¡Solicitud Enviada!'}
            </Text>
            
            <Text style={styles.alertMessage}>
              {alertMessage}
            </Text>

            <TouchableOpacity
              style={[
                styles.alertButton,
                alertType === 'required' ? styles.requiredButton : styles.successButton
              ]}
              onPress={() => setShowAlertModal(false)}
            >
              <Text style={styles.alertButtonText}>
                {alertType === 'required' ? 'Entendido' : '¡Genial!'}
              </Text>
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
    backgroundColor: '#f8fafc',
  },
  header: {
    backgroundColor: colors.white,
    paddingVertical: 25,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
    marginBottom: 5,
  },
  manzyImage: {
    width: 80,
    height: 80,
    resizeMode: 'contain',
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.primary,
    letterSpacing: 0.5,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  assignmentCard: {
    backgroundColor: colors.white,
    padding: 25,
    borderRadius: 20,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  assignmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  assignmentTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
  },
  professionalBadge: {
    backgroundColor: colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.white,
    letterSpacing: 0.5,
  },
  assignmentDetails: {
    marginBottom: 15,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    paddingVertical: 5,
  },
  detailLabel: {
    fontSize: 14,
    color: '#64748b',
    fontWeight: '500',
  },
  detailValue: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '600',
  },
  descriptionText: {
    fontSize: 15,
    color: '#475569',
    lineHeight: 22,
    fontStyle: 'italic',
    textAlign: 'center',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  mealsSection: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 20,
    textAlign: 'center',
  },
  mealsGrid: {
    gap: 16,
  },
  mealCard: {
    backgroundColor: colors.white,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  desayunoCard: {
    borderLeftWidth: 5,
    borderLeftColor: '#f59e0b',
  },
  almuerzoCard: {
    borderLeftWidth: 5,
    borderLeftColor: '#10b981',
  },
  comidaCard: {
    borderLeftWidth: 5,
    borderLeftColor: '#ef4444',
  },
  cenaCard: {
    borderLeftWidth: 5,
    borderLeftColor: '#8b5cf6',
  },
  snacksCard: {
    borderLeftWidth: 5,
    borderLeftColor: '#06b6d4',
  },
  mealHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  mealTime: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  timeBadge: {
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  timeText: {
    fontSize: 11,
    color: '#64748b',
    fontWeight: '600',
  },
  mealDescription: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
    fontWeight: '500',
    marginBottom: 15,
  },
  modifyButton: {
    backgroundColor: '#f8fafc',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    alignItems: 'center',
  },
  modifyButtonText: {
    fontSize: 12,
    color: '#475569',
    fontWeight: '600',
  },
  infoCard: {
    backgroundColor: '#fffbeb',
    padding: 20,
    borderRadius: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#f59e0b',
    marginBottom: 20,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#92400e',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 13,
    color: '#92400e',
    lineHeight: 18,
    opacity: 0.9,
  },
  spacer: {
    height: 20,
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 25,
    width: '90%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 15,
    textAlign: 'center',
  },
  modalSubtitle: {
    fontSize: 14,
    color: colors.text,
    marginBottom: 8,
    fontWeight: '600',
  },
  textInput: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    padding: 15,
    fontSize: 14,
    marginBottom: 15,
  },
  reasonInput: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  suggestionInput: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  modalNote: {
    fontSize: 12,
    color: '#64748b',
    fontStyle: 'italic',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 16,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#f1f5f9',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  submitButton: {
    backgroundColor: colors.primary,
  },
  cancelButtonText: {
    color: '#475569',
    fontWeight: '600',
  },
  submitButtonText: {
    color: colors.white,
    fontWeight: '600',
  },
  // Alert Modal Styles
  alertOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  alertContent: {
    backgroundColor: colors.white,
    borderRadius: 25,
    padding: 30,
    width: '85%',
    maxWidth: 350,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 15,
  },
  requiredAlert: {
    borderTopWidth: 6,
    borderTopColor: '#ef4444',
  },
  successAlert: {
    borderTopWidth: 6,
    borderTopColor: '#10b981',
  },
  alertImage: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  alertTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 15,
    textAlign: 'center',
  },
  requiredTitle: {
    color: '#ef4444',
  },
  successTitle: {
    color: '#10b981',
  },
  alertMessage: {
    fontSize: 16,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 25,
  },
  alertButton: {
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 25,
    minWidth: 120,
  },
  requiredButton: {
    backgroundColor: '#ef4444',
  },
  successButton: {
    backgroundColor: '#10b981',
  },
  alertButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});