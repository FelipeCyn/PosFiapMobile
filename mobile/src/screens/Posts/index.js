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
import PostCard from '../../components/PostCard';
import Input from '../../components/Input';
import styles from './styles';

export default function Posts({ navigation }) {
  const { user, logout } = useAuth();
  const { confirm, alert } = useConfirm();

  const fetchPosts = useCallback(async () => {
    const response = await api.get('/posts');
    return response.data.data.posts;
  }, []);

  const { data: posts, loading, refreshing, refresh } = useFetch(fetchPosts);
  const { search, setSearch, filteredData } = useSearch(posts, ['title', 'description', 'author']);

  const handleDelete = async (post) => {
    const confirmDelete = await confirm('Excluir Post', `Deseja realmente excluir "${post.title}"?`);

    if (confirmDelete) {
      try {
        await api.delete(`/posts/${post.id}`);
        refresh();
      } catch (error) {
        alert('Erro', error.response?.data?.error?.message || 'Erro ao excluir post');
      }
    }
  };

  const renderPost = ({ item }) => (
    <PostCard
      post={item}
      showEditButton={true}
      onViewPress={() => navigation.navigate('VisualizarPost', { post: item })}
      onEditPress={() => navigation.navigate('EditarPost', { post: item })}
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
        title="Posts"
        subtitle={`${user?.name} (${user?.role})`}
        actions={headerActions}
        onBackPress={() => navigation.navigate('Home')}
      />

      <View style={styles.createButtonContainer}>
        <Button
          title="+ Criar novo post"
          onPress={() => navigation.navigate('CriarPost')}
        />
      </View>

      <View style={styles.searchContainer}>
        <Input
          placeholder="Buscar posts por palavra-chave..."
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {filteredData.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Nenhum post encontrado</Text>
        </View>
      ) : (
        <FlatList
          data={filteredData}
          keyExtractor={(item) => item.id}
          renderItem={renderPost}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={refresh} />
          }
        />
      )}
    </View>
  );
}
