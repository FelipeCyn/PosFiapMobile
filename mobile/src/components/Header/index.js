import { View, Text, TouchableOpacity } from 'react-native';
import Button from '../Button';
import styles from './styles';

export default function Header({
  title,
  subtitle,
  actions = [],
  onBackPress,
  style,
}) {
  const navActions = actions.filter((action) => action.variant !== 'danger');
  const logoutAction = actions.find((action) => action.variant === 'danger');

  const hasNavActions = navActions.length > 0;

  return (
    <View style={[styles.container, style]}>
      <View style={styles.topRow}>
        {onBackPress && (
          <TouchableOpacity style={styles.backButton} onPress={onBackPress}>
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>
        )}
        <View style={styles.titleContainer}>
          <Text style={styles.title}>{title}</Text>
          {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        </View>
        {logoutAction && (
          <Button
            title={logoutAction.title}
            variant={logoutAction.variant}
            onPress={logoutAction.onPress}
            style={styles.actionButton}
          />
        )}
      </View>

      {hasNavActions && (
        <View style={styles.actionsRow}>
          {navActions.map((action, index) => (
            <Button
              key={index}
              title={action.title}
              variant={action.variant || 'primary'}
              onPress={action.onPress}
              style={styles.actionButton}
            />
          ))}
        </View>
      )}
    </View>
  );
}
