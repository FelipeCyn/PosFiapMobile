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
import { useFetch, useSearch } from '../../hooks';
import Header from '../../components/Header';
import Button from '../../components/Button';
import PostCard from '../../components/PostCard';
import Input from '../../components/Input';
import styles from './styles';

export default function Home({ navigation }) {
  const { user, logout } = useAuth();

  const fetchPosts = useCallback(async () => {
    const response = await api.get('/posts');
    return response.data.data.posts;
  }, []);

  const { data: posts, loading, refreshing, refresh } = useFetch(fetchPosts);
  const { search, setSearch, filteredData } = useSearch(posts, ['title', 'description', 'author']);

  const renderPost = ({ item }) => (
    <PostCard
      post={item}
      showEditButton={false}
      onViewPress={() => navigation.navigate('VisualizarPost', { post: item })}
    />
  );

  const isProfessor = user?.role === 'professor';

  const headerActions = isProfessor
    ? [
        { title: 'Posts', variant: 'outline', onPress: () => navigation.navigate('Posts') },
        { title: 'Professores', variant: 'outline', onPress: () => navigation.navigate('Professores') },
        { title: 'Sair', variant: 'danger', onPress: logout },
      ]
    : [
        { title: 'Alunos', variant: 'outline', onPress: () => navigation.navigate('Alunos') },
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
        title="Home"
        subtitle={`${user?.name} (${user?.role})`}
        actions={headerActions}
      />

      {isProfessor && (
        <View style={styles.createButtonContainer}>
          <Button
            title="+ Criar novo post"
            onPress={() => navigation.navigate('CriarPost')}
          />
        </View>
      )}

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
