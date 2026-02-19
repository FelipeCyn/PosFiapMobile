import { useCallback } from 'react';
import {
  Text,
  View,
  FlatList,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import api from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import { useFetch, useSearch, useConfirm } from '../../hooks';
import Header from '../../components/Header';
import Button from '../../components/Button';
import UserCard from '../../components/UserCard';
import Input from '../../components/Input';
import styles from './styles';

export default function Professores({ navigation }) {
  const { user, logout } = useAuth();
  const { confirm, alert } = useConfirm();

  const fetchProfessores = useCallback(async () => {
    const response = await api.get('/professores');
    return response.data.data.professors;
  }, []);

  const { data: professores, loading, refreshing, refresh } = useFetch(fetchProfessores);
  const { search, setSearch, filteredData } = useSearch(professores, ['name', 'email']);

  const handleDelete = async (professor) => {
    const confirmDelete = await confirm('Excluir Professor', `Deseja realmente excluir ${professor.name}?`);

    if (confirmDelete) {
      try {
        await api.delete(`/professores/${professor.id}`);
        refresh();
      } catch (error) {
        alert('Erro', error.response?.data?.error?.message || 'Erro ao excluir professor');
      }
    }
  };

  const renderProfessor = ({ item }) => (
    <UserCard
      user={item}
      isCurrentUser={item.id === user?.id}
      onEditPress={() => navigation.navigate('EditarUsuario', { userData: item, userType: 'professor' })}
      onDeletePress={() => handleDelete(item)}
    />
  );

  const headerActions = [
    { title: 'Sair', variant: 'danger', onPress: logout },
  ];

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header
        title="Professores"
        subtitle={`${user?.name} (${user?.role})`}
        actions={headerActions}
        onBackPress={() => navigation.goBack()}
      />

      <View style={styles.createButtonContainer}>
        <Button
          title="+ Cadastrar novo professor"
          onPress={() => navigation.navigate('CriarProfessor')}
        />
      </View>

      <View style={styles.searchContainer}>
        <Input
          placeholder="Buscar professor por palavra-chave..."
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {filteredData.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Nenhum professor encontrado</Text>
        </View>
      ) : (
        <FlatList
          data={filteredData}
          keyExtractor={(item) => item.id}
          renderItem={renderProfessor}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={refresh} />
          }
        />
      )}
    </View>
  );
}
