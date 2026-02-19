import { View, Text, TouchableOpacity } from 'react-native';
import styles from './styles';

export default function UserCard({ user, onEditPress, onDeletePress, isCurrentUser }) {
  return (
    <View style={styles.container}>
      <View style={styles.nameContainer}>
        <Text style={styles.name}>{user.name}</Text>
        {isCurrentUser && <Text style={styles.youBadge}>(Você)</Text>}
      </View>
      <Text style={styles.email}>{user.email}</Text>
      {(onEditPress || (!isCurrentUser && onDeletePress)) && (
        <View style={styles.buttonsContainer}>
          {onEditPress && (
            <TouchableOpacity style={styles.editButton} onPress={onEditPress}>
              <Text style={styles.editButtonText}>Editar</Text>
            </TouchableOpacity>
          )}
          {!isCurrentUser && onDeletePress && (
            <TouchableOpacity style={styles.deleteButton} onPress={onDeletePress}>
              <Text style={styles.deleteButtonText}>Excluir</Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </View>
  );
}
