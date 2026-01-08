import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  StyleSheet, 
  TouchableOpacity, 
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
  Alert,
  ImageBackground,
  Modal,
  Image
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

// Colores NutriCare
const colors = {
  primary: '#2E8B57',
  primaryLight: '#3CB371',
  primaryDark: '#228B22',
  secondary: '#1E6EA7',
  white: '#FFFFFF',
  grayLight: '#F5F5F5',
  gray: '#808080',
  grayDark: '#4A4A4A',
  success: '#4CAF50',
  warning: '#FF9800',
  error: '#F44336',
};

// Dominios de correo válidos
const VALID_EMAIL_DOMAINS = [
  'gmail.com',
  'hotmail.com',
  'outlook.com',
  'yahoo.com',
  'icloud.com',
  'protonmail.com',
  'live.com',
  'msn.com',
  'aol.com',
  'yandex.com'
];

export default function LoginScreen({ navigation }: any) {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isLogin, setIsLogin] = useState(true); // true = Login, false = Registro
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [showRecoveryModal, setShowRecoveryModal] = useState(false);
  const [showRecoverySuccessModal, setShowRecoverySuccessModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [emailError, setEmailError] = useState('');
  
  // Estados para el formulario
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    nombre: '',
    email: '',
    confirmPassword: ''
  });

  // Función para validar correo electrónico
  const validateEmail = (email: string) => {
    if (!email) return { isValid: false, message: '' };
    
    // Verificar formato básico de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return { 
        isValid: false, 
        message: 'Formato de correo electrónico inválido' 
      };
    }

    // Extraer el dominio del correo
    const domain = email.split('@')[1]?.toLowerCase();
    
    // Verificar si el dominio está en la lista de válidos
    if (!VALID_EMAIL_DOMAINS.includes(domain)) {
      const validDomains = VALID_EMAIL_DOMAINS.join(', ');
      return { 
        isValid: false, 
        message: `Dominio no válido. Use: ${validDomains}` 
      };
    }

    return { isValid: true, message: '' };
  };

  const handleLogin = async () => {
    if (!formData.username.trim() || !formData.password.trim()) {
      showErrorPopup('Por favor completa todos los campos');
      return;
    }

    // Validar formato de email si el usuario ingresa un email
    if (formData.username.includes('@')) {
      const emailValidation = validateEmail(formData.username);
      if (!emailValidation.isValid) {
        showErrorPopup(emailValidation.message);
        return;
      }
    }

    setIsLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      navigation.navigate('Dashboard');
    } catch (error) {
      showErrorPopup('Credenciales incorrectas');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async () => {
    if (!formData.nombre.trim() || !formData.email.trim() || !formData.password.trim()) {
      showErrorPopup('Por favor completa todos los campos');
      return;
    }

    // Validar correo electrónico
    const emailValidation = validateEmail(formData.email);
    if (!emailValidation.isValid) {
      showErrorPopup(emailValidation.message);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      showErrorPopup('Las contraseñas no coinciden');
      return;
    }

    if (formData.password.length < 6) {
      showErrorPopup('La contraseña debe tener al menos 6 caracteres');
      return;
    }

    setIsLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mostrar popup de éxito
      setShowSuccessModal(true);
    } catch (error) {
      showErrorPopup('No se pudo crear la cuenta. Intenta nuevamente.');
    } finally {
      setIsLoading(false);
    }
  };

  const showErrorPopup = (message: string) => {
    setErrorMessage(message);
    setShowErrorModal(true);
  };

  const handleForgotPassword = () => {
    setShowRecoveryModal(true);
  };

  const handleSuccessContinue = () => {
    setShowSuccessModal(false);
    // Cambiar a login y prellenar datos
    setIsLogin(true);
    setFormData({
      ...formData,
      username: formData.email,
      password: ''
    });
  };

  const handleRecoverySend = () => {
    const recoveryEmail = formData.email || formData.username;
    
    // Validar correo en recuperación
    if (recoveryEmail.includes('@')) {
      const emailValidation = validateEmail(recoveryEmail);
      if (!emailValidation.isValid) {
        showErrorPopup(emailValidation.message);
        return;
      }
    }

    setShowRecoveryModal(false);
    setShowRecoverySuccessModal(true);
  };

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Validar email en tiempo real solo para el campo de email en registro
    if (field === 'email' && value) {
      const validation = validateEmail(value);
      setEmailError(validation.message);
    } else if (field === 'email' && !value) {
      setEmailError('');
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    // Limpiar contraseñas y errores al cambiar modo
    setFormData({
      ...formData,
      password: '',
      confirmPassword: ''
    });
    setEmailError('');
  };

  // Popup de Éxito - Cuenta Creada
  const SuccessModal = () => (
    <Modal
      visible={showSuccessModal}
      transparent={true}
      animationType="fade"
      onRequestClose={() => setShowSuccessModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.successModalContent}>
          <Image 
            source={require('../../assets/manzyfeli.png')}
            style={styles.modalImage}
          />
          <Text style={styles.successModalTitle}>¡Cuenta Creada!</Text>
          <Text style={styles.successModalText}>
            Tu cuenta ha sido creada exitosamente. Ahora puedes iniciar sesión con tus credenciales.
          </Text>
          <TouchableOpacity 
            style={styles.successModalButton}
            onPress={handleSuccessContinue}
          >
            <Text style={styles.successModalButtonText}>Continuar al Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  // Popup de Error
  const ErrorModal = () => (
    <Modal
      visible={showErrorModal}
      transparent={true}
      animationType="fade"
      onRequestClose={() => setShowErrorModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.errorModalContent}>
          <Image 
            source={require('../../assets/manzytite.png')}
            style={styles.modalImage}
          />
          <Text style={styles.errorModalTitle}>¡Ups!</Text>
          <Text style={styles.errorModalText}>
            {errorMessage}
          </Text>
          <TouchableOpacity 
            style={styles.errorModalButton}
            onPress={() => setShowErrorModal(false)}
          >
            <Text style={styles.errorModalButtonText}>Entendido</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  // Popup de Recuperación de Contraseña
  const RecoveryModal = () => (
    <Modal
      visible={showRecoveryModal}
      transparent={true}
      animationType="fade"
      onRequestClose={() => setShowRecoveryModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.recoveryModalContent}>
          <Image 
            source={require('../../assets/manzysabio.png')}
            style={styles.modalImage}
          />
          <Text style={styles.recoveryModalTitle}>Recuperar Contraseña</Text>
          <Text style={styles.recoveryModalText}>
            Ingresa tu correo electrónico y te enviaremos un enlace para restablecer tu contraseña.
          </Text>
          
          <View style={[
            styles.recoveryInputContainer,
            emailError ? styles.inputError : null
          ]}>
            <Ionicons 
              name="mail-outline" 
              size={20} 
              color={emailError ? colors.error : colors.gray} 
              style={styles.inputIcon} 
            />
            <TextInput
              style={styles.recoveryInput}
              placeholder="Correo Electrónico"
              placeholderTextColor={colors.gray}
              autoCapitalize="none"
              keyboardType="email-address"
              autoCorrect={false}
              onChangeText={(text) => updateFormData('email', text)}
              value={formData.email || formData.username}
            />
          </View>

          {emailError ? (
            <Text style={styles.errorText}>{emailError}</Text>
          ) : null}

          <View style={styles.recoveryButtonsContainer}>
            <TouchableOpacity 
              style={styles.recoveryCancelButton}
              onPress={() => setShowRecoveryModal(false)}
            >
              <Text style={styles.recoveryCancelText}>Cancelar</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.recoverySendButton}
              onPress={handleRecoverySend}
            >
              <Text style={styles.recoverySendText}>Enviar Enlace</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  // Popup de Éxito - Envío de Recuperación
  const RecoverySuccessModal = () => (
    <Modal
      visible={showRecoverySuccessModal}
      transparent={true}
      animationType="fade"
      onRequestClose={() => setShowRecoverySuccessModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.recoverySuccessModalContent}>
          <Image 
            source={require('../../assets/manzysabio.png')}
            style={styles.modalImage}
          />
          <Text style={styles.recoverySuccessModalTitle}>¡Enlace Enviado!</Text>
          <Text style={styles.recoverySuccessModalText}>
            Se ha enviado un enlace de recuperación a tu correo electrónico. Revisa tu bandeja de entrada y sigue las instrucciones para restablecer tu contraseña.
          </Text>
          <TouchableOpacity 
            style={styles.recoverySuccessModalButton}
            onPress={() => setShowRecoverySuccessModal(false)}
          >
            <Text style={styles.recoverySuccessModalButtonText}>Entendido</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ImageBackground
        source={require('../../assets/fondologo.jpg')}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.overlay}>
            
            {/* Header con Logo */}
            <View style={styles.header}>
              <View style={styles.logoContainer}>
                <Text style={styles.logoText}>Nutri</Text>
                <Text style={styles.logoTextCare}>Care</Text>
              </View>
              <Text style={styles.tagline}>
                {isLogin ? 'Cuidado Nutricional Profesional' : 'Crear Cuenta'}
              </Text>
            </View>

            {/* Form Container */}
            <View style={styles.formContainer}>
              <Text style={styles.welcomeText}>
                {isLogin ? 'Bienvenido' : 'Registro'}
              </Text>
              <Text style={styles.instructionText}>
                {isLogin ? 'Inicia sesión en tu cuenta' : 'Completa tus datos para crear tu cuenta'}
              </Text>

              {/* Campo Nombre (solo en registro) */}
              {!isLogin && (
                <View style={styles.inputContainer}>
                  <Ionicons name="person-outline" size={20} color={colors.gray} style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Nombre Completo"
                    placeholderTextColor={colors.gray}
                    value={formData.nombre}
                    onChangeText={(text) => updateFormData('nombre', text)}
                    autoCapitalize="words"
                    editable={!isLoading}
                  />
                </View>
              )}

              {/* Campo Usuario/Email */}
              <View style={[
                styles.inputContainer,
                emailError && !isLogin ? styles.inputError : null
              ]}>
                <Ionicons 
                  name={isLogin ? "person-outline" : "mail-outline"} 
                  size={20} 
                  color={emailError && !isLogin ? colors.error : colors.gray} 
                  style={styles.inputIcon} 
                />
                <TextInput
                  style={styles.input}
                  placeholder={isLogin ? "Usuario o Email" : "Correo Electrónico"}
                  placeholderTextColor={colors.gray}
                  value={isLogin ? formData.username : formData.email}
                  onChangeText={(text) => updateFormData(isLogin ? 'username' : 'email', text)}
                  autoCapitalize="none"
                  keyboardType={isLogin ? "default" : "email-address"}
                  autoCorrect={false}
                  editable={!isLoading}
                />
              </View>

              {/* Mensaje de error para email en registro */}
              {!isLogin && emailError ? (
                <Text style={styles.errorText}>{emailError}</Text>
              ) : null}

              {/* Información de dominios válidos */}
              {!isLogin && (
                <Text style={styles.domainInfoText}>
                  Dominios válidos: gmail.com, hotmail.com, outlook.com, yahoo.com, etc.
                </Text>
              )}

              {/* Campo Contraseña */}
              <View style={styles.inputContainer}>
                <Ionicons name="lock-closed-outline" size={20} color={colors.gray} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Contraseña"
                  placeholderTextColor={colors.gray}
                  secureTextEntry={!showPassword}
                  value={formData.password}
                  onChangeText={(text) => updateFormData('password', text)}
                  editable={!isLoading}
                />
                <TouchableOpacity 
                  style={styles.eyeIcon}
                  onPress={() => setShowPassword(!showPassword)}
                  disabled={isLoading}
                >
                  <Ionicons 
                    name={showPassword ? "eye-off-outline" : "eye-outline"} 
                    size={20} 
                    color={colors.gray} 
                  />
                </TouchableOpacity>
              </View>

              {/* Confirmar Contraseña (solo en registro) */}
              {!isLogin && (
                <View style={styles.inputContainer}>
                  <Ionicons name="lock-closed-outline" size={20} color={colors.gray} style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Confirmar Contraseña"
                    placeholderTextColor={colors.gray}
                    secureTextEntry={!showPassword}
                    value={formData.confirmPassword}
                    onChangeText={(text) => updateFormData('confirmPassword', text)}
                    editable={!isLoading}
                  />
                </View>
              )}

              {/* Olvidé contraseña (solo en login) */}
              {isLogin && (
                <TouchableOpacity 
                  style={styles.forgotPassword}
                  onPress={handleForgotPassword}
                  disabled={isLoading}
                >
                  <Text style={styles.forgotPasswordText}>¿Olvidaste tu contraseña?</Text>
                </TouchableOpacity>
              )}

              {/* Botón Principal */}
              <TouchableOpacity 
                style={[
                  styles.primaryButton,
                  isLoading && styles.buttonDisabled
                ]}
                onPress={isLogin ? handleLogin : handleRegister}
                disabled={isLoading}
              >
                {isLoading ? (
                  <ActivityIndicator color={colors.white} />
                ) : (
                  <Text style={styles.primaryButtonText}>
                    {isLogin ? 'INICIAR SESIÓN' : 'CREAR CUENTA'}
                  </Text>
                )}
              </TouchableOpacity>

              {/* Cambiar entre Login y Registro */}
              <TouchableOpacity 
                style={styles.switchModeButton}
                onPress={toggleMode}
                disabled={isLoading}
              >
                <Text style={styles.switchModeText}>
                  {isLogin ? '¿No tienes cuenta? ' : '¿Ya tienes cuenta? '}
                  <Text style={styles.switchModeBold}>
                    {isLogin ? 'Regístrate' : 'Inicia Sesión'}
                  </Text>
                </Text>
              </TouchableOpacity>
            </View>

            {/* Footer */}
            <View style={styles.footer}>
              <Text style={styles.footerText}>
                © 2025 NutriCare - Todos los derechos reservados
              </Text>
            </View>
          </View>
        </ScrollView>

        {/* Popups Personalizados */}
        <SuccessModal />
        <ErrorModal />
        <RecoveryModal />
        <RecoverySuccessModal />
      </ImageBackground>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1 
  },
  backgroundImage: {
    flex: 1,
    width: width,
    height: height,
  },
  scrollContainer: {
    flexGrow: 1,
  },
  overlay: {
    flex: 1,
    padding: 25,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    minHeight: height,
  },
  header: {
    alignItems: 'center',
    marginTop: 60,
    marginBottom: 40,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  logoText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: colors.white,
  },
  logoTextCare: {
    fontSize: 36,
    fontWeight: 'bold',
    color: colors.primary,
  },
  tagline: {
    fontSize: 16,
    color: colors.grayLight,
    textAlign: 'center',
  },
  formContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 20,
    padding: 25,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 15,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.grayDark,
    textAlign: 'center',
    marginBottom: 5,
  },
  instructionText: {
    fontSize: 16,
    color: colors.gray,
    textAlign: 'center',
    marginBottom: 30,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.grayLight,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  inputError: {
    borderColor: colors.error,
    borderWidth: 2,
  },
  inputIcon: {
    padding: 15,
  },
  input: {
    flex: 1,
    padding: 15,
    fontSize: 16,
    color: colors.grayDark,
  },
  eyeIcon: {
    padding: 15,
  },
  errorText: {
    color: colors.error,
    fontSize: 12,
    marginBottom: 10,
    marginLeft: 10,
    fontWeight: '500',
  },
  domainInfoText: {
    color: colors.gray,
    fontSize: 11,
    marginBottom: 15,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  forgotPassword: {
    alignItems: 'flex-end',
    marginBottom: 20,
  },
  forgotPasswordText: {
    color: colors.secondary,
    fontSize: 14,
    fontWeight: '600',
  },
  primaryButton: {
    backgroundColor: colors.primary,
    padding: 18,
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: colors.primary,
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  primaryButtonText: {
    color: colors.white,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  switchModeButton: {
    alignItems: 'center',
    padding: 10,
  },
  switchModeText: {
    color: colors.gray,
    fontSize: 14,
    textAlign: 'center',
  },
  switchModeBold: {
    color: colors.primary,
    fontWeight: 'bold',
  },
  footer: {
    alignItems: 'center',
    marginTop: 'auto',
    paddingVertical: 20,
  },
  footerText: {
    color: colors.white,
    textAlign: 'center',
    fontSize: 12,
    opacity: 0.8,
  },
  // Estilos para los Popups
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalImage: {
    width: 120,
    height: 120,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  // Popup de Éxito - Cuenta Creada
  successModalContent: {
    backgroundColor: colors.white,
    borderRadius: 25,
    padding: 30,
    width: '90%',
    maxWidth: 400,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 15,
    borderTopWidth: 6,
    borderTopColor: colors.success,
  },
  successModalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.success,
    marginBottom: 15,
    textAlign: 'center',
  },
  successModalText: {
    fontSize: 16,
    color: colors.grayDark,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 25,
  },
  successModalButton: {
    backgroundColor: colors.success,
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 25,
    minWidth: 150,
  },
  successModalButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  // Popup de Error
  errorModalContent: {
    backgroundColor: colors.white,
    borderRadius: 25,
    padding: 30,
    width: '90%',
    maxWidth: 400,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 15,
    borderTopWidth: 6,
    borderTopColor: colors.error,
  },
  errorModalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.error,
    marginBottom: 15,
    textAlign: 'center',
  },
  errorModalText: {
    fontSize: 16,
    color: colors.grayDark,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 25,
  },
  errorModalButton: {
    backgroundColor: colors.error,
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 25,
    minWidth: 120,
  },
  errorModalButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  // Popup de Recuperación
  recoveryModalContent: {
    backgroundColor: colors.white,
    borderRadius: 25,
    padding: 30,
    width: '90%',
    maxWidth: 400,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 15,
    borderTopWidth: 6,
    borderTopColor: colors.secondary,
  },
  recoveryModalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 15,
    textAlign: 'center',
  },
  recoveryModalText: {
    fontSize: 16,
    color: colors.grayDark,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 20,
  },
  recoveryInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.grayLight,
    width: '100%',
  },
  recoveryInput: {
    flex: 1,
    padding: 15,
    fontSize: 16,
    color: colors.grayDark,
  },
  recoveryButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    gap: 10,
  },
  recoveryCancelButton: {
    backgroundColor: colors.grayLight,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    flex: 1,
  },
  recoveryCancelText: {
    color: colors.grayDark,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  recoverySendButton: {
    backgroundColor: colors.secondary,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    flex: 1,
  },
  recoverySendText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  // Popup de Éxito - Recuperación Enviada
  recoverySuccessModalContent: {
    backgroundColor: colors.white,
    borderRadius: 25,
    padding: 30,
    width: '90%',
    maxWidth: 400,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 15,
    borderTopWidth: 6,
    borderTopColor: colors.secondary,
  },
  recoverySuccessModalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 15,
    textAlign: 'center',
  },
  recoverySuccessModalText: {
    fontSize: 16,
    color: colors.grayDark,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 25,
  },
  recoverySuccessModalButton: {
    backgroundColor: colors.secondary,
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 25,
    minWidth: 120,
  },
  recoverySuccessModalButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});