import { View, Text, TouchableOpacity } from 'react-native';
import styles from './styles';

export default function PostCard({ post, showEditButton, onEditPress, onDeletePress, onViewPress }) {
  const truncateDescription = (text, maxLength = 100) => {
    if (!text || text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + '...';
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{post.title}</Text>
      <Text style={styles.author}>Por: {post.author}</Text>
      <Text style={styles.description}>{truncateDescription(post.description)}</Text>
      <View style={styles.buttonsContainer}>
        {onViewPress && (
          <TouchableOpacity style={styles.viewButton} onPress={onViewPress}>
            <Text style={styles.viewButtonText}>Visualizar</Text>
          </TouchableOpacity>
        )}
        {showEditButton && (
          <>
            <TouchableOpacity style={styles.editButton} onPress={onEditPress}>
              <Text style={styles.editButtonText}>Editar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.deleteButton} onPress={onDeletePress}>
              <Text style={styles.deleteButtonText}>Excluir</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </View>
  );
}
