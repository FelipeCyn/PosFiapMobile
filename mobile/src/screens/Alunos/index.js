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

export default function Alunos({ navigation }) {
  const { user, logout } = useAuth();
  const { confirm, alert } = useConfirm();

  const fetchAlunos = useCallback(async () => {
    const response = await api.get('/alunos');
    return response.data.data.alunos;
  }, []);

  const { data: alunos, loading, refreshing, refresh } = useFetch(fetchAlunos);
  const { search, setSearch, filteredData } = useSearch(alunos, ['name', 'email']);

  const handleDelete = async (aluno) => {
    const confirmDelete = await confirm('Excluir Aluno', `Deseja realmente excluir ${aluno.name}?`);

    if (confirmDelete) {
      try {
        await api.delete(`/alunos/${aluno.id}`);
        refresh();
      } catch (error) {
        alert('Erro', error.response?.data?.error?.message || 'Erro ao excluir aluno');
      }
    }
  };

  const renderAluno = ({ item }) => (
    <UserCard
      user={item}
      isCurrentUser={item.id === user?.id}
      onEditPress={() => navigation.navigate('EditarUsuario', { userData: item, userType: 'aluno' })}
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
        title="Alunos"
        subtitle={`${user?.name} (${user?.role})`}
        actions={headerActions}
        onBackPress={() => navigation.goBack()}
      />

      <View style={styles.createButtonContainer}>
        <Button
          title="+ Cadastrar novo aluno"
          onPress={() => navigation.navigate('CriarAluno')}
        />
      </View>

      <View style={styles.searchContainer}>
        <Input
          placeholder="Buscar aluno por palavra-chave..."
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {filteredData.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Nenhum aluno encontrado</Text>
        </View>
      ) : (
        <FlatList
          data={filteredData}
          keyExtractor={(item) => item.id}
          renderItem={renderAluno}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={refresh} />
          }
        />
      )}
    </View>
  );
}
