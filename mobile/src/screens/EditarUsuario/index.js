import { useState } from 'react';
import {
  Text,
  View,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import api from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import Header from '../../components/Header';
import Button from '../../components/Button';
import styles from './styles';

export default function EditarUsuario({ navigation, route }) {
  const { userData, userType } = route.params;
  const [name, setName] = useState(userData.name);
  const [email, setEmail] = useState(userData.email);
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { user, logout, updateUser } = useAuth();
  const isCurrentUser = userData.id === user?.id;

  const endpoint = userType === 'professor' ? '/professores' : '/alunos';
  const screenName = userType === 'professor' ? 'Professores' : 'Alunos';
  const title = userType === 'professor' ? 'Editar Professor' : 'Editar Aluno';

  const handleUpdate = async () => {
    if (!name || !email) {
      Alert.alert('Erro', 'Nome e email são obrigatórios');
      return;
    }

    setLoading(true);
    try {
      const updateData = { name, email };
      if (password) {
        updateData.password = password;
      }
      await api.put(`${endpoint}/${userData.id}`, updateData);

      if (isCurrentUser) {
        await updateUser({ name, email });
      }

      navigation.reset({
        index: 0,
        routes: [{ name: 'Home' }, { name: screenName }],
      });
    } catch (error) {
      Alert.alert('Erro', error.response?.data?.error?.message || 'Erro ao atualizar');
      setLoading(false);
    }
  };

  const headerActions = [
    { title: 'Sair', variant: 'danger', onPress: logout },
  ];

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Header
        title={title}
        subtitle={`${user?.name} (${user?.role})`}
        actions={headerActions}
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView style={styles.content}>
        <Text style={styles.label}>Nome</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite o nome"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite o email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Nova Senha (opcional)</Text>
        <TextInput
          style={styles.input}
          placeholder="Deixe em branco para manter a atual"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <Button
          title="Salvar Alterações"
          onPress={handleUpdate}
          loading={loading}
          style={styles.button}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
