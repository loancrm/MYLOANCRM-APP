import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

interface BreadcrumbProps {
  title: string;
  subtitle?: string;          // ➤ NEW FIELD
  onBack?: () => void;
  showEdit?: boolean;
  onEdit?: () => void;
  containerStyle?: object;
  textStyle?: object;
  subtitleStyle?: object;     // ➤ Optional custom style
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({
  title,
  subtitle,
  onBack,
  showEdit = false,
  onEdit,
  containerStyle,
  textStyle,
  subtitleStyle,
}) => {
  return (
    <View style={[styles.container, containerStyle]}>
      
      {/* Back Arrow + Title + Subtitle */}
      <TouchableOpacity onPress={onBack} style={styles.leftSection}>
        <Icon name="arrow-back" size={20} color="#333" />

        <View style={styles.textWrapper}>
          <Text style={[styles.title, textStyle]}>{title}</Text>

          {/* Subtitle (Optional) */}
          {subtitle ? (
            <Text style={[styles.subtitle, subtitleStyle]}>{subtitle}</Text>
          ) : null}
        </View>
      </TouchableOpacity>

      {/* Edit Icon */}
      {showEdit && (
        <TouchableOpacity onPress={onEdit} style={styles.editIconWrapper}>
          <Icon name="create-outline" size={18} color="#333" />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default Breadcrumb;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: '#F5F5F5',
    borderBottomWidth: 0.4,
    borderColor: '#ddd',
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  textWrapper: {
    marginLeft: 6,
  },
  title: {
    fontSize: 15,
    color: '#222',
    fontWeight: '600',
  },
  subtitle: {
    fontSize: 12,
    color: '#666',
    marginTop: 1,
  },
  editIconWrapper: {
    padding: 4,
  },
});
