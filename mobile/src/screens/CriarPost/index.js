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

export default function CriarPost({ navigation }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const { user, logout } = useAuth();

  const handleCreate = async () => {
    if (!title || !author || !description) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }

    setLoading(true);
    try {
      await api.post('/posts', { title, author, description });
      navigation.reset({
        index: 0,
        routes: [{ name: 'Home' }],
      });
    } catch (error) {
      Alert.alert('Erro', error.response?.data?.error?.message || 'Erro ao criar post');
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
        title="Novo Post"
        subtitle={`${user?.name} (${user?.role})`}
        actions={headerActions}
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView style={styles.content}>
        <Text style={styles.label}>Título</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite o título do post"
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>Autor</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite o nome do autor"
          value={author}
          onChangeText={setAuthor}
        />

        <Text style={styles.label}>Descrição</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Digite a descrição do post"
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={4}
        />

        <Button
          title="Criar Post"
          onPress={handleCreate}
          loading={loading}
          style={styles.button}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
