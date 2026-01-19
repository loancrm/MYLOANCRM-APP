import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

type User = {
  name: string;
  email: string;
  phone: string;
  joiningDate: string;
  addedOn: string;
  status: string;
  userImage: string[];
};

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  // E.g. 'Jun 3, 2024, 4:19 PM'
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
};

const ProfileCard: React.FC<{ user: User }> = React.memo(({ user }) => {
  const mainImage = user?.userImage && user?.userImage?.length > 0
    ? `https://${user?.userImage[0]}`
    : undefined; // Or use a local placeholder image

  return (
    <View style={styles.card}>
      <Image
        source={ mainImage ? { uri: mainImage } : {uri: 'https://upload.wikimedia.org/wikipedia/commons/1/14/No_Image_Available.jpg?20200913095930'}}
        style={styles?.avatar}
      />
      <Text style={styles.name}>{user?.name}</Text>
      <Text style={styles.role}>Tele Sales</Text>
      <View style={styles.statusRow}>
        <Text style={styles.statusText}>Status: </Text>
        <View style={styles.statusDot} />
        <Text style={styles.activeText}>{user?.status}</Text>
      </View>
      <View style={styles.infoBlock}>
        <Text style={styles.infoLabel}>Email</Text>
        <Text style={styles.infoValue}>{user?.email}</Text>
        <Text style={styles.infoLabel}>Phone Number</Text>
        <Text style={styles.infoValue}>{user?.phone}</Text>
        <Text style={styles.infoLabel}>Joining Date</Text>
        <Text style={styles.infoValue}>
          {formatDate(user?.joiningDate).split(',')[0] + ', ' + formatDate(user?.joiningDate).split(',')[1]}
        </Text>
        <Text style={styles.infoLabel}>Created On</Text>
        <Text style={styles.infoValue}>{formatDate(user?.addedOn)}</Text>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    padding: 20,
    borderRadius: 12,
    backgroundColor: 'white',
    elevation: 3,
    margin: 14,
    alignItems: 'center',
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 60,
    marginBottom: 12,
    backgroundColor: '#eaeaea',
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    color: '#3c3d6d',
    marginBottom: 4,
  },
  role: {
    fontSize: 16,
    color: '#9d9d9d',
    marginBottom: 8,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 7,
  },
  statusText: {
    color: '#666',
    fontSize: 16,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#36d39a',
    marginLeft: 4,
    marginRight: 4,
  },
  activeText: {
    color: '#36d39a',
    fontSize: 16,
    fontWeight: '600',
  },
  infoBlock: {
    marginTop: 12,
    width: '100%',
  },
  infoLabel: {
    color: '#888',
    fontSize: 13,
    marginTop: 7,
  },
  infoValue: {
    color: '#313142',
    fontSize: 16,
    marginTop: 1,
    fontWeight: '500',
  },
});

export default ProfileCard;
