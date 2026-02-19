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

export default function EditarPost({ navigation, route }) {
  const { post } = route.params;
  const [title, setTitle] = useState(post.title);
  const [author, setAuthor] = useState(post.author);
  const [description, setDescription] = useState(post.description);
  const [loading, setLoading] = useState(false);
  const { user, logout } = useAuth();

  const handleUpdate = async () => {
    if (!title || !author || !description) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }

    setLoading(true);
    try {
      await api.put(`/posts/${post.id}`, { title, author, description });
      navigation.reset({
        index: 0,
        routes: [{ name: 'Home' }],
      });
    } catch (error) {
      Alert.alert('Erro', error.response?.data?.error?.message || 'Erro ao atualizar post');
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
        title="Editar Post"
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
          title="Salvar Alterações"
          onPress={handleUpdate}
          loading={loading}
          style={styles.button}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
