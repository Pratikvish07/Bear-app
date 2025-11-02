import React from 'react';
import { View, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { Text, Card, Button, Chip, Divider, List } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'ProgramDetail'>;

const { width } = Dimensions.get('window');

export function ProgramDetailScreen({ navigation, route }: Props) {
  const { programName, programData } = route.params;

  const navigateToAuth = () => {
    navigation.navigate('Register');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Section */}
        <View style={[styles.headerSection, { backgroundColor: programData.color }]}>
          <View style={styles.headerContent}>
            <Text style={styles.programIcon}>{programData.icon}</Text>
            <Text variant="displaySmall" style={styles.headerTitle}>
              {programData.name}
            </Text>
            <Text variant="bodyLarge" style={styles.headerDescription}>
              {programData.description}
            </Text>
          </View>
        </View>

        {/* Overview Section */}
        <View style={styles.section}>
          <Card style={styles.overviewCard}>
            <Card.Content>
              <Text variant="headlineSmall" style={styles.sectionTitle}>
                Program Overview
              </Text>
              <Text variant="bodyLarge" style={styles.overviewText}>
                {programData.fullDescription}
              </Text>
              
              <View style={styles.quickInfo}>
                <View style={styles.infoItem}>
                  <Text variant="labelLarge" style={styles.infoLabel}>Duration</Text>
                  <Chip mode="outlined" style={styles.infoChip}>
                    {programData.duration}
                  </Chip>
                </View>
                
                <View style={styles.infoItem}>
                  <Text variant="labelLarge" style={styles.infoLabel}>Age Groups</Text>
                  <View style={styles.chipContainer}>
                    {programData.ageGroups.map((age, index) => (
                      <Chip key={index} mode="outlined" style={styles.ageChip}>
                        {age}
                      </Chip>
                    ))}
                  </View>
                </View>
              </View>
            </Card.Content>
          </Card>
        </View>

        {/* Learning Objectives */}
        <View style={styles.section}>
          <Card style={styles.objectivesCard}>
            <Card.Content>
              <Text variant="headlineSmall" style={styles.sectionTitle}>
                Learning Objectives
              </Text>
              <Text variant="bodyMedium" style={styles.sectionSubtitle}>
                What students will achieve in this program
              </Text>
              <Divider style={styles.divider} />
              
              {programData.objectives.map((objective, index) => (
                <List.Item
                  key={index}
                  title={objective}
                  left={() => (
                    <View style={[styles.bulletPoint, { backgroundColor: programData.color }]}>
                      <Text style={styles.bulletText}>{index + 1}</Text>
                    </View>
                  )}
                  titleStyle={styles.objectiveText}
                  style={styles.objectiveItem}
                />
              ))}
            </Card.Content>
          </Card>
        </View>

        {/* Materials & Resources */}
        <View style={styles.section}>
          <Card style={styles.materialsCard}>
            <Card.Content>
              <Text variant="headlineSmall" style={styles.sectionTitle}>
                Materials & Resources
              </Text>
              <Text variant="bodyMedium" style={styles.sectionSubtitle}>
                What we provide for the program
              </Text>
              <Divider style={styles.divider} />
              
              <View style={styles.materialsList}>
                {programData.materials.map((material, index) => (
                  <View key={index} style={styles.materialItem}>
                    <Text style={styles.materialIcon}>✓</Text>
                    <Text variant="bodyLarge" style={styles.materialText}>
                      {material}
                    </Text>
                  </View>
                ))}
              </View>
            </Card.Content>
          </Card>
        </View>

        {/* Expected Outcomes */}
        <View style={styles.section}>
          <Card style={styles.outcomesCard}>
            <Card.Content>
              <Text variant="headlineSmall" style={styles.sectionTitle}>
                Expected Outcomes
              </Text>
              <Text variant="bodyMedium" style={styles.sectionSubtitle}>
                Skills and growth students will develop
              </Text>
              <Divider style={styles.divider} />
              
              <View style={styles.outcomesList}>
                {programData.outcomes.map((outcome, index) => (
                  <Card key={index} style={styles.outcomeCard}>
                    <Card.Content style={styles.outcomeContent}>
                      <Text style={styles.outcomeIcon}>🎯</Text>
                      <Text variant="bodyLarge" style={styles.outcomeText}>
                        {outcome}
                      </Text>
                    </Card.Content>
                  </Card>
                ))}
              </View>
            </Card.Content>
          </Card>
        </View>

        {/* Call to Action */}
        <View style={styles.section}>
          <Card style={[styles.ctaCard, { borderTopColor: programData.color }]}>
            <Card.Content style={styles.ctaContent}>
              <Text variant="headlineSmall" style={styles.ctaTitle}>
                Ready to Join {programData.name}?
              </Text>
              <Text variant="bodyLarge" style={styles.ctaDescription}>
                Start your creative journey with B.E.A.R. for Youth today!
              </Text>
              
              <View style={styles.ctaButtons}>
                <Button
                  mode="contained"
                  onPress={navigateToAuth}
                  style={[styles.ctaButton, { backgroundColor: programData.color }]}
                  labelStyle={styles.ctaButtonLabel}
                >
                  Enroll Now
                </Button>
                
                <Button
                  mode="outlined"
                  onPress={() => navigation.goBack()}
                  style={styles.backButton}
                  labelStyle={[styles.backButtonLabel, { color: programData.color }]}
                >
                  Back to Programs
                </Button>
              </View>
            </Card.Content>
          </Card>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text variant="bodyMedium" style={styles.footerText}>
            Building Equity, Aspiration, Resilience
          </Text>
          <Text variant="bodySmall" style={styles.footerSubtext}>
            Equitable access to creative arts for all young people
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  headerSection: {
    paddingHorizontal: 20,
    paddingVertical: 40,
    minHeight: 300,
    justifyContent: 'center',
  },
  headerContent: {
    alignItems: 'center',
  },
  programIcon: {
    fontSize: 80,
    marginBottom: 16,
  },
  headerTitle: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 12,
  },
  headerDescription: {
    color: '#fff',
    textAlign: 'center',
    opacity: 0.9,
    lineHeight: 24,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#2d3436',
  },
  sectionSubtitle: {
    marginBottom: 16,
    opacity: 0.7,
    color: '#636e72',
  },
  divider: {
    marginBottom: 16,
  },
  overviewCard: {
    elevation: 4,
    backgroundColor: '#fff',
  },
  overviewText: {
    lineHeight: 24,
    marginBottom: 24,
    color: '#2d3436',
  },
  quickInfo: {
    gap: 16,
  },
  infoItem: {
    marginBottom: 12,
  },
  infoLabel: {
    marginBottom: 8,
    color: '#636e72',
  },
  infoChip: {
    alignSelf: 'flex-start',
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  ageChip: {
    marginRight: 8,
    marginBottom: 8,
  },
  objectivesCard: {
    elevation: 4,
    backgroundColor: '#fff',
  },
  bulletPoint: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  bulletText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  objectiveText: {
    color: '#2d3436',
    lineHeight: 22,
  },
  objectiveItem: {
    paddingVertical: 8,
  },
  materialsCard: {
    elevation: 4,
    backgroundColor: '#fff',
  },
  materialsList: {
    gap: 12,
  },
  materialItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  materialIcon: {
    fontSize: 20,
    color: '#00b894',
    marginRight: 12,
    fontWeight: 'bold',
  },
  materialText: {
    flex: 1,
    color: '#2d3436',
  },
  outcomesCard: {
    elevation: 4,
    backgroundColor: '#fff',
  },
  outcomesList: {
    gap: 12,
  },
  outcomeCard: {
    elevation: 1,
    backgroundColor: '#f8f9fa',
  },
  outcomeContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  outcomeIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  outcomeText: {
    flex: 1,
    color: '#2d3436',
  },
  ctaCard: {
    elevation: 4,
    backgroundColor: '#fff',
    borderTopWidth: 4,
  },
  ctaContent: {
    alignItems: 'center',
    padding: 24,
  },
  ctaTitle: {
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#2d3436',
  },
  ctaDescription: {
    textAlign: 'center',
    marginBottom: 24,
    color: '#636e72',
  },
  ctaButtons: {
    gap: 12,
    width: '100%',
    alignItems: 'center',
  },
  ctaButton: {
    paddingVertical: 8,
    paddingHorizontal: 32,
  },
  ctaButtonLabel: {
    color: '#fff',
    fontWeight: 'bold',
  },
  backButton: {
    paddingVertical: 4,
    paddingHorizontal: 24,
  },
  backButtonLabel: {
    fontWeight: 'bold',
  },
  footer: {
    padding: 32,
    alignItems: 'center',
    backgroundColor: '#2d3436',
  },
  footerText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  footerSubtext: {
    color: '#ddd',
    textAlign: 'center',
  },
});
