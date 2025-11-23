import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  RefreshControl,
  Alert,
} from 'react-native';
import {
  Text,
  Card,
  Button,
  FAB,
  ActivityIndicator,
  Searchbar,
  IconButton,
  Dialog,
  Portal,
  TextInput,
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SchoolService } from '../services/school';
import type { RootStackParamList, School } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'SchoolManagement'>;

export function SchoolManagementScreen({ navigation }: Props) {
  const [schools, setSchools] = useState<School[]>([]);
  const [filteredSchools, setFilteredSchools] = useState<School[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [editingSchool, setEditingSchool] = useState<School | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    contactPerson: '',
    contactPhone: '',
    contactEmail: '',
  });

  useEffect(() => {
    loadSchools();
  }, []);

  useEffect(() => {
    filterSchools();
  }, [searchQuery, schools]);

  const loadSchools = async () => {
    try {
      const result = await SchoolService.getAllSchools();
      if (result.success && result.data) {
        setSchools(result.data);
      } else {
        Alert.alert('Error', result.error || 'Failed to load schools');
      }
    } catch (error) {
      console.error('Failed to load schools:', error);
      Alert.alert('Error', 'An unexpected error occurred');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const filterSchools = () => {
    if (!searchQuery.trim()) {
      setFilteredSchools(schools);
      return;
    }

    const query = searchQuery.toLowerCase();
    const filtered = schools.filter(
      (school) =>
        school.name.toLowerCase().includes(query) ||
        school.city.toLowerCase().includes(query) ||
        school.state.toLowerCase().includes(query)
    );
    setFilteredSchools(filtered);
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadSchools();
  };

  const handleAddSchool = () => {
    setEditingSchool(null);
    setFormData({
      name: '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
      contactPerson: '',
      contactPhone: '',
      contactEmail: '',
    });
    setShowAddDialog(true);
  };

  const handleEditSchool = (school: School) => {
    setEditingSchool(school);
    setFormData({
      name: school.name,
      address: school.address,
      city: school.city,
      state: school.state,
      zipCode: school.zipCode,
      contactPerson: school.contactPerson,
      contactPhone: school.contactPhone,
      contactEmail: school.contactEmail,
    });
    setShowAddDialog(true);
  };

  const handleSaveSchool = async () => {
    if (!formData.name.trim() || !formData.city.trim()) {
      Alert.alert('Validation Error', 'Please fill in all required fields');
      return;
    }

    try {
      let result;
      if (editingSchool) {
        result = await SchoolService.updateSchool(editingSchool.id, formData);
      } else {
        result = await SchoolService.createSchool(formData);
      }

      if (result.success) {
        Alert.alert(
          'Success',
          `School ${editingSchool ? 'updated' : 'created'} successfully`
        );
        setShowAddDialog(false);
        loadSchools();
      } else {
        Alert.alert('Error', result.error || 'Failed to save school');
      }
    } catch (error) {
      console.error('Failed to save school:', error);
      Alert.alert('Error', 'An unexpected error occurred');
    }
  };

  const handleDeleteSchool = (school: School) => {
    Alert.alert(
      'Delete School',
      `Are you sure you want to delete ${school.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            const result = await SchoolService.deleteSchool(school.id);
            if (result.success) {
              Alert.alert('Success', 'School deleted successfully');
              loadSchools();
            } else {
              Alert.alert('Error', result.error || 'Failed to delete school');
            }
          },
        },
      ]
    );
  };

  const renderSchoolCard = (school: School) => {
    return (
      <Card key={school.id} style={styles.schoolCard}>
        <Card.Content>
          <View style={styles.cardHeader}>
            <Text variant="titleLarge" style={styles.schoolName}>
              {school.name}
            </Text>
            <View style={styles.cardActions}>
              <IconButton
                icon="pencil"
                size={20}
                onPress={() => handleEditSchool(school)}
              />
              <IconButton
                icon="delete"
                size={20}
                iconColor="#F44336"
                onPress={() => handleDeleteSchool(school)}
              />
            </View>
          </View>

          <View style={styles.schoolInfo}>
            <Text variant="bodyMedium" style={styles.infoText}>
              📍 {school.address}
            </Text>
            <Text variant="bodyMedium" style={styles.infoText}>
              🏙️ {school.city}, {school.state} {school.zipCode}
            </Text>
            <Text variant="bodyMedium" style={styles.infoText}>
              👤 {school.contactPerson}
            </Text>
            <Text variant="bodyMedium" style={styles.infoText}>
              📞 {school.contactPhone}
            </Text>
            <Text variant="bodyMedium" style={styles.infoText}>
              ✉️ {school.contactEmail}
            </Text>
          </View>
        </Card.Content>
      </Card>
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" />
          <Text style={styles.loadingText}>Loading schools...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text variant="headlineMedium" style={styles.headerTitle}>
          School Management
        </Text>
        <Text variant="bodyMedium" style={styles.headerSubtitle}>
          {schools.length} school{schools.length !== 1 ? 's' : ''}
        </Text>
      </View>

      <Searchbar
        placeholder="Search schools..."
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchBar}
      />

      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {filteredSchools.length === 0 ? (
          <Card style={styles.emptyCard}>
            <Card.Content>
              <Text variant="bodyLarge" style={styles.emptyText}>
                {searchQuery ? 'No schools found' : 'No schools added yet'}
              </Text>
              {!searchQuery && (
                <Button
                  mode="contained"
                  onPress={handleAddSchool}
                  style={styles.emptyButton}
                  icon="plus"
                >
                  Add Your First School
                </Button>
              )}
            </Card.Content>
          </Card>
        ) : (
          filteredSchools.map(renderSchoolCard)
        )}
      </ScrollView>

      <FAB
        icon="plus"
        label="Add School"
        style={styles.fab}
        onPress={handleAddSchool}
      />

      <Portal>
        <Dialog
          visible={showAddDialog}
          onDismiss={() => setShowAddDialog(false)}
        >
          <Dialog.Title>
            {editingSchool ? 'Edit School' : 'Add New School'}
          </Dialog.Title>
          <Dialog.ScrollArea>
            <ScrollView>
              <TextInput
                label="School Name *"
                value={formData.name}
                onChangeText={(text) =>
                  setFormData({ ...formData, name: text })
                }
                mode="outlined"
                style={styles.input}
              />
              <TextInput
                label="Address *"
                value={formData.address}
                onChangeText={(text) =>
                  setFormData({ ...formData, address: text })
                }
                mode="outlined"
                style={styles.input}
              />
              <TextInput
                label="City *"
                value={formData.city}
                onChangeText={(text) =>
                  setFormData({ ...formData, city: text })
                }
                mode="outlined"
                style={styles.input}
              />
              <TextInput
                label="State *"
                value={formData.state}
                onChangeText={(text) =>
                  setFormData({ ...formData, state: text })
                }
                mode="outlined"
                style={styles.input}
              />
              <TextInput
                label="Zip Code"
                value={formData.zipCode}
                onChangeText={(text) =>
                  setFormData({ ...formData, zipCode: text })
                }
                mode="outlined"
                keyboardType="numeric"
                style={styles.input}
              />
              <TextInput
                label="Contact Person *"
                value={formData.contactPerson}
                onChangeText={(text) =>
                  setFormData({ ...formData, contactPerson: text })
                }
                mode="outlined"
                style={styles.input}
              />
              <TextInput
                label="Contact Phone *"
                value={formData.contactPhone}
                onChangeText={(text) =>
                  setFormData({ ...formData, contactPhone: text })
                }
                mode="outlined"
                keyboardType="phone-pad"
                style={styles.input}
              />
              <TextInput
                label="Contact Email *"
                value={formData.contactEmail}
                onChangeText={(text) =>
                  setFormData({ ...formData, contactEmail: text })
                }
                mode="outlined"
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
              />
            </ScrollView>
          </Dialog.ScrollArea>
          <Dialog.Actions>
            <Button onPress={() => setShowAddDialog(false)}>Cancel</Button>
            <Button onPress={handleSaveSchool}>Save</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
  },
  header: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: '#666',
    marginTop: 4,
  },
  searchBar: {
    margin: 16,
    marginBottom: 8,
  },
  scrollView: {
    flex: 1,
    padding: 16,
  },
  schoolCard: {
    marginBottom: 12,
    backgroundColor: '#fff',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  schoolName: {
    fontWeight: 'bold',
    flex: 1,
  },
  cardActions: {
    flexDirection: 'row',
  },
  schoolInfo: {
    gap: 6,
  },
  infoText: {
    color: '#666',
  },
  emptyCard: {
    backgroundColor: '#fff',
    padding: 16,
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    marginBottom: 16,
  },
  emptyButton: {
    marginTop: 8,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#2196F3',
  },
  input: {
    marginBottom: 12,
  },
});
