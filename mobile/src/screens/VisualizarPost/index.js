import { View, Text, ScrollView } from 'react-native';
import { useAuth } from '../../contexts/AuthContext';
import Header from '../../components/Header';
import styles from './styles';

export default function VisualizarPost({ navigation, route }) {
  const { user, logout } = useAuth();
  const { post } = route.params;

  const headerActions = [
    { title: 'Sair', variant: 'danger', onPress: logout },
  ];

  return (
    <View style={styles.container}>
      <Header
        title="Post"
        subtitle={`${user?.name} (${user?.role})`}
        actions={headerActions}
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        <Text style={styles.title}>{post.title}</Text>
        <Text style={styles.author}>Por: {post.author}</Text>
        <Text style={styles.description}>{post.description}</Text>
      </ScrollView>
    </View>
  );
}
