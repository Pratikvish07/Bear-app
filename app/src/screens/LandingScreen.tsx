import React from 'react';
import { View, StyleSheet, ScrollView, Dimensions, Image } from 'react-native';
import { Text, Card, Button, Divider, Chip } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList, ProgramData } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Landing'>;

const { width } = Dimensions.get('window');

export function LandingScreen({ navigation }: Props) {
  // Authentic programs from BEAR for Youth website with detailed information
  const programs: ProgramData[] = [
    {
      name: 'Music',
      icon: '🎵',
      color: '#FF6B6B',
      description: 'Foundational music education and creative expression',
      fullDescription:
        'Our music program combines traditional musical foundations with contemporary creative expression. Students learn fundamental music theory, instrument techniques, and develop their unique artistic voice through guided instruction and collaborative projects.',
      objectives: [
        'Develop fundamental music theory and reading skills',
        'Learn proper instrumental or vocal techniques',
        'Foster creative expression through composition and improvisation',
        'Build confidence through performance opportunities',
        'Understand music history and cultural contexts',
      ],
      ageGroups: ['Elementary', 'Middle School', 'High School'],
      duration: '12-week sessions',
      materials: [
        'Instruments provided',
        'Sheet music and theory books',
        'Recording equipment',
        'Performance space access',
      ],
      outcomes: [
        'Improved musical literacy',
        'Enhanced creative confidence',
        'Better listening and collaboration skills',
        'Cultural appreciation and understanding',
      ],
    },
    {
      name: 'Visual Arts',
      icon: '🎨',
      color: '#4ECDC4',
      description: 'Traditional and contemporary visual arts techniques',
      fullDescription:
        'Explore the world of visual arts through both traditional and digital mediums. Students develop technical skills while discovering their personal artistic style through drawing, painting, sculpture, and digital art creation.',
      objectives: [
        'Master fundamental drawing and painting techniques',
        'Explore various artistic mediums and tools',
        'Develop personal artistic style and voice',
        'Learn art history and cultural contexts',
        'Create portfolio-worthy artwork',
      ],
      ageGroups: ['All Ages', 'Elementary', 'Middle School', 'High School'],
      duration: '10-week sessions',
      materials: [
        'Art supplies and materials',
        'Canvas and paper',
        'Digital art tablets',
        'Professional easels and workspace',
      ],
      outcomes: [
        'Enhanced visual perception',
        'Improved fine motor skills',
        'Creative problem-solving abilities',
        'Artistic portfolio development',
      ],
    },
    {
      name: 'Dance + Movement',
      icon: '💃',
      color: '#45B7D1',
      description: 'Creative movement and dance expression',
      fullDescription:
        'Express yourself through the art of movement and dance. Our program encompasses various dance styles while emphasizing creativity, physical fitness, and emotional expression through choreographed and improvisational movement.',
      objectives: [
        'Develop coordination and rhythm skills',
        'Learn various dance styles and techniques',
        'Build physical strength and flexibility',
        'Express emotions through movement',
        'Collaborate in group choreography projects',
      ],
      ageGroups: ['Elementary', 'Middle School', 'High School'],
      duration: '8-week sessions',
      materials: [
        'Professional dance studio',
        'Sound system and music',
        'Mirrors and barres',
        'Costume and prop access',
      ],
      outcomes: [
        'Improved physical fitness',
        'Enhanced self-expression',
        'Better body awareness',
        'Increased confidence and poise',
      ],
    },
    {
      name: 'Media Arts',
      icon: '🎬',
      color: '#96CEB4',
      description: 'Digital storytelling and media creation',
      fullDescription:
        'Dive into the digital world of media creation including video production, photography, podcasting, and digital storytelling. Students learn technical skills while developing their unique voice in digital media.',
      objectives: [
        'Master digital media production tools',
        'Develop storytelling and narrative skills',
        'Learn photography and videography techniques',
        'Understand media ethics and digital citizenship',
        'Create professional-quality media projects',
      ],
      ageGroups: ['Middle School', 'High School'],
      duration: '12-week sessions',
      materials: [
        'Professional cameras and equipment',
        'Video editing software',
        'Audio recording tools',
        'Computer lab access',
      ],
      outcomes: [
        'Digital literacy skills',
        'Creative storytelling abilities',
        'Technical production knowledge',
        'Media portfolio creation',
      ],
    },
    {
      name: 'Wellness + SEL',
      icon: '🧘',
      color: '#FFEAA7',
      description: 'Social-emotional learning and wellness practices',
      fullDescription:
        'Focus on mental health, emotional intelligence, and personal wellness through mindfulness practices, stress management techniques, and social-emotional skill development in a supportive environment.',
      objectives: [
        'Develop emotional intelligence and self-awareness',
        'Learn stress management and coping strategies',
        'Practice mindfulness and meditation techniques',
        'Build healthy relationship skills',
        'Foster resilience and growth mindset',
      ],
      ageGroups: ['All Ages', 'Elementary', 'Middle School', 'High School'],
      duration: '6-week sessions',
      materials: [
        'Meditation cushions and mats',
        'Wellness journals',
        'Relaxation music and tools',
        'Quiet reflection spaces',
      ],
      outcomes: [
        'Improved emotional regulation',
        'Better stress management',
        'Enhanced self-awareness',
        'Stronger interpersonal skills',
      ],
    },
    {
      name: 'Tutoring',
      icon: '📚',
      color: '#A8E6CF',
      description: 'Academic support and acceleration',
      fullDescription:
        'Personalized academic support across all subjects with focus on building strong study habits, critical thinking skills, and academic confidence through one-on-one and small group instruction.',
      objectives: [
        'Improve academic performance across subjects',
        'Develop effective study strategies',
        'Build critical thinking and problem-solving skills',
        'Increase academic confidence and motivation',
        'Prepare for standardized tests and college readiness',
      ],
      ageGroups: ['Elementary', 'Middle School', 'High School'],
      duration: 'Ongoing support',
      materials: [
        'Textbooks and learning materials',
        'Online learning platforms',
        'Study guides and resources',
        'Quiet study spaces',
      ],
      outcomes: [
        'Improved grades and test scores',
        'Better study habits',
        'Increased academic confidence',
        'College and career readiness',
      ],
    },
    {
      name: 'Animation',
      icon: '🎞️',
      color: '#FFD93D',
      description: 'Digital animation and storytelling',
      fullDescription:
        'Bring stories to life through the art of animation. Students learn both traditional and digital animation techniques while developing storytelling skills and creating their own animated projects.',
      objectives: [
        'Learn fundamental animation principles',
        'Master digital animation software',
        'Develop character design and storyboarding skills',
        'Create original animated short films',
        'Understand animation industry workflows',
      ],
      ageGroups: ['Middle School', 'High School'],
      duration: '14-week sessions',
      materials: [
        'Animation software licenses',
        'Drawing tablets and styluses',
        'High-performance computers',
        'Professional animation resources',
      ],
      outcomes: [
        'Technical animation skills',
        'Creative storytelling abilities',
        'Digital art proficiency',
        'Portfolio development',
      ],
    },
    {
      name: 'Drama',
      icon: '🎭',
      color: '#FFB6C1',
      description: 'Theater arts and dramatic expression',
      fullDescription:
        'Explore the world of theater through acting, improvisation, script writing, and stage production. Students develop confidence, communication skills, and creative expression through dramatic arts.',
      objectives: [
        'Develop acting and performance skills',
        'Learn improvisation and creative expression',
        'Understand script analysis and character development',
        'Participate in full theatrical productions',
        'Build public speaking and confidence',
      ],
      ageGroups: ['Elementary', 'Middle School', 'High School'],
      duration: '10-week sessions',
      materials: [
        'Theater space and stage',
        'Costumes and props',
        'Lighting and sound equipment',
        'Scripts and performance materials',
      ],
      outcomes: [
        'Enhanced communication skills',
        'Increased self-confidence',
        'Creative expression abilities',
        'Teamwork and collaboration skills',
      ],
    },
    {
      name: 'STEM',
      icon: '🔬',
      color: '#DDA0DD',
      description: 'Science, technology, engineering, and math',
      fullDescription:
        'Hands-on exploration of science, technology, engineering, and mathematics through project-based learning, experiments, and real-world problem solving that connects STEM concepts to everyday life.',
      objectives: [
        'Develop scientific inquiry and critical thinking',
        'Learn programming and technology skills',
        'Apply engineering design process',
        'Solve real-world mathematical problems',
        'Conduct hands-on experiments and research',
      ],
      ageGroups: ['Elementary', 'Middle School', 'High School'],
      duration: '12-week sessions',
      materials: [
        'Laboratory equipment',
        'Computers and programming tools',
        'Engineering kits and materials',
        'Scientific instruments',
      ],
      outcomes: [
        'Enhanced problem-solving skills',
        'STEM career awareness',
        'Technical proficiency',
        'Scientific literacy',
      ],
    },
    {
      name: 'Fashion Design',
      icon: '👗',
      color: '#F8BBD9',
      description: 'Creative fashion and design thinking',
      fullDescription:
        'Explore the creative world of fashion design through sketching, pattern making, sewing, and sustainable fashion practices while developing personal style and design thinking skills.',
      objectives: [
        'Learn fashion illustration and design sketching',
        'Master basic sewing and pattern-making techniques',
        'Understand sustainable and ethical fashion practices',
        'Develop personal design aesthetic',
        'Create original fashion pieces',
      ],
      ageGroups: ['Middle School', 'High School'],
      duration: '10-week sessions',
      materials: [
        'Sewing machines and tools',
        'Fabrics and notions',
        'Design software',
        'Pattern-making supplies',
      ],
      outcomes: [
        'Creative design skills',
        'Technical sewing abilities',
        'Sustainable fashion awareness',
        'Personal style development',
      ],
    },
    {
      name: 'Cooking',
      icon: '👨‍🍳',
      color: '#FFAAA5',
      description: 'Culinary arts and nutrition education',
      fullDescription:
        'Learn culinary skills, nutrition science, and food culture through hands-on cooking experiences that emphasize healthy eating, cultural appreciation, and practical life skills.',
      objectives: [
        'Develop fundamental cooking techniques',
        'Learn nutrition science and healthy eating habits',
        'Explore diverse cultural cuisines',
        'Practice food safety and kitchen management',
        'Create original recipes and meal plans',
      ],
      ageGroups: ['Elementary', 'Middle School', 'High School'],
      duration: '8-week sessions',
      materials: [
        'Professional kitchen facilities',
        'Cooking tools and equipment',
        'Fresh ingredients and supplies',
        'Recipe books and resources',
      ],
      outcomes: [
        'Practical cooking skills',
        'Nutritional awareness',
        'Cultural food appreciation',
        'Healthy lifestyle habits',
      ],
    },
    {
      name: 'Sports',
      icon: '⚽',
      color: '#98D8C8',
      description: 'Physical fitness and team building',
      fullDescription:
        'Develop physical fitness, teamwork, and leadership skills through various sports activities that emphasize fun, inclusion, and personal growth while building healthy lifestyle habits.',
      objectives: [
        'Improve physical fitness and coordination',
        'Learn various sports skills and techniques',
        'Develop teamwork and leadership abilities',
        'Build sportsmanship and fair play values',
        'Establish healthy lifestyle habits',
      ],
      ageGroups: ['All Ages', 'Elementary', 'Middle School', 'High School'],
      duration: '6-week sessions',
      materials: [
        'Sports equipment and gear',
        'Athletic facilities and fields',
        'Safety equipment',
        'Training resources',
      ],
      outcomes: [
        'Enhanced physical fitness',
        'Improved teamwork skills',
        'Leadership development',
        'Healthy lifestyle habits',
      ],
    },
  ];

  // Authentic core values from BEAR for Youth website
  const coreValues = [
    {
      title: 'Equity',
      description:
        'We believe equity is an essential component to a healthy and thriving society. By eliminating barriers to accessing creative arts, our collective culture and society will flourish.',
      icon: '⚖️',
      color: '#2c5f7d',
    },
    {
      title: 'Aspiration',
      description:
        'We believe in instilling a growth mindset in young people. Eliminating arbitrary barriers to creative expression will widen the aspirational aperture in young people to pursue their passions.',
      icon: '🌟',
      color: '#d4a574',
    },
    {
      title: 'Resilience',
      description:
        'We believe resilience is a key component for healthy mental and physical growth. Through exposure to coping skills that leverage creative practices, young people will have the tools to face and overcome adversity.',
      icon: '💪',
      color: '#5a8ca8',
    },
  ];

  const navigateToAuth = (screen: 'Register' | 'Login') => {
    navigation.navigate(screen);
  };

  const navigateToProgram = (program: ProgramData) => {
    try {
      navigation.navigate('ProgramDetail', {
        programName: program.name,
        programData: program,
      });
    } catch (error) {
      console.error('Navigation error:', error);
      // Fallback: navigate to register if there's an issue
      navigation.navigate('Register');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <View style={styles.heroOverlay}>
            <View style={styles.heroContent}>
              <View style={styles.logoContainer}>
                <Text style={styles.bearIcon}>🐻</Text>
                <View style={styles.logoTextContainer}>
                  <Text variant="displayMedium" style={styles.heroTitle}>
                    B.E.A.R.
                  </Text>
                  <Text variant="titleSmall" style={styles.heroAcronym}>
                    for Youth
                  </Text>
                </View>
              </View>

              <Text variant="headlineMedium" style={styles.heroMainTitle}>
                Building Equity, Aspiration, Resilience
              </Text>

              <View style={styles.heroTagline}>
                <Text style={styles.taglineIcon}>✨</Text>
                <Text variant="titleMedium" style={styles.taglineText}>
                  Empowering Young Minds Through Creative Arts
                </Text>
                <Text style={styles.taglineIcon}>✨</Text>
              </View>

              <Text variant="bodyLarge" style={styles.heroDescription}>
                Customized, California standards-aligned after school enrichment
                programs, workshops and clinics that encourage sustainable
                social-emotional growth through art, music, and creative
                practices.
              </Text>

              <View style={styles.heroStats}>
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>12</Text>
                  <Text style={styles.statLabel}>Programs</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>3</Text>
                  <Text style={styles.statLabel}>Core Values</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>∞</Text>
                  <Text style={styles.statLabel}>Possibilities</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Mission & Vision Section */}
        <View style={styles.section}>
          <View style={styles.missionVisionContainer}>
            <Text variant="displaySmall" style={styles.missionVisionMainTitle}>
              Our Purpose
            </Text>
            <Text variant="bodyLarge" style={styles.missionVisionSubtitle}>
              Transforming lives through creative expression and equitable
              access to the arts
            </Text>

            {/* Mission Card */}
            <Card style={styles.enhancedMissionCard}>
              <View style={styles.missionIconContainer}>
                <Text style={styles.missionIcon}>🎯</Text>
              </View>
              <Card.Content style={styles.enhancedMissionContent}>
                <View style={styles.missionHeader}>
                  <Text
                    variant="headlineMedium"
                    style={styles.enhancedSectionTitle}
                  >
                    Our Mission
                  </Text>
                  <Text style={styles.missionBadge}>Why We Exist</Text>
                </View>
                <Text variant="bodyLarge" style={styles.enhancedMissionText}>
                  The mission of Building Equity, Aspiration, Resilience is to
                  build social and emotional resilience, and a growth mindset in
                  young people through equitable access to visual and performing
                  arts.
                </Text>
                <View style={styles.missionHighlights}>
                  <View style={styles.highlightItem}>
                    <Text style={styles.highlightIcon}>💪</Text>
                    <Text style={styles.highlightText}>Build Resilience</Text>
                  </View>
                  <View style={styles.highlightItem}>
                    <Text style={styles.highlightIcon}>🧠</Text>
                    <Text style={styles.highlightText}>Growth Mindset</Text>
                  </View>
                  <View style={styles.highlightItem}>
                    <Text style={styles.highlightIcon}>🎨</Text>
                    <Text style={styles.highlightText}>Creative Arts</Text>
                  </View>
                </View>
              </Card.Content>
            </Card>

            {/* Vision Card */}
            <Card style={styles.enhancedVisionCard}>
              <View style={styles.visionIconContainer}>
                <Text style={styles.visionIcon}>🌟</Text>
              </View>
              <Card.Content style={styles.enhancedVisionContent}>
                <View style={styles.visionHeader}>
                  <Text
                    variant="headlineMedium"
                    style={styles.enhancedSectionTitle}
                  >
                    Our Vision
                  </Text>
                  <Text style={styles.visionBadge}>Where We're Going</Text>
                </View>
                <Text variant="bodyLarge" style={styles.enhancedVisionText}>
                  Building Equity, Aspiration, Resilience envisions a society in
                  which all young people have equitable access to arts and
                  creative practices regardless of background or circumstances,
                  that help them build a foundation of resilience and support
                  their growth through creative expression.
                </Text>
                <View style={styles.visionGoals}>
                  <View style={styles.goalItem}>
                    <Text style={styles.goalNumber}>01</Text>
                    <Text style={styles.goalText}>
                      Equitable Access for All
                    </Text>
                  </View>
                  <View style={styles.goalItem}>
                    <Text style={styles.goalNumber}>02</Text>
                    <Text style={styles.goalText}>
                      Creative Foundation Building
                    </Text>
                  </View>
                  <View style={styles.goalItem}>
                    <Text style={styles.goalNumber}>03</Text>
                    <Text style={styles.goalText}>
                      Resilient Community Growth
                    </Text>
                  </View>
                </View>
              </Card.Content>
            </Card>
          </View>
        </View>

        {/* Programs Section */}
        <View style={styles.section}>
          <Text variant="headlineSmall" style={styles.sectionTitle}>
            Our Programs
          </Text>
          <Text variant="bodyMedium" style={styles.sectionSubtitle}>
            Discover creative arts and enrichment opportunities
          </Text>
          <View style={styles.programsGrid}>
            {programs.map((program, index) => (
              <Card
                key={index}
                style={[styles.programCard, { borderLeftColor: program.color }]}
                onPress={() => navigateToProgram(program)}
              >
                <Card.Content style={styles.programContent}>
                  <Text style={styles.programIcon}>{program.icon}</Text>
                  <Text variant="titleMedium" style={styles.programName}>
                    {program.name}
                  </Text>
                  <Text variant="bodySmall" style={styles.programDescription}>
                    {program.description}
                  </Text>
                  <Button
                    mode="text"
                    compact
                    onPress={() => navigateToProgram(program)}
                    labelStyle={[
                      styles.learnMoreLabel,
                      { color: program.color },
                    ]}
                  >
                    Learn More
                  </Button>
                </Card.Content>
              </Card>
            ))}
          </View>
        </View>

        {/* Core Values Section */}
        <View style={styles.section}>
          <Text variant="headlineSmall" style={styles.sectionTitle}>
            What Sets Us Apart
          </Text>
          <Text variant="bodyMedium" style={styles.sectionSubtitle}>
            Our approach leverages the best of the "old school" and blends it
            with the best of the "new school"
          </Text>
          <Card style={styles.approachCard}>
            <Card.Content>
              <Text variant="titleMedium" style={styles.approachTitle}>
                Old School + New School + Talented Artists
              </Text>
              <Text variant="bodyMedium" style={styles.approachText}>
                <Text style={styles.boldText}>Old School:</Text> providing
                foundational lessons is the first step in building a strong
                repertoire of creative arts skills.{'\n\n'}
                <Text style={styles.boldText}>New School:</Text> learning best
                practices in how to leverage the latest creative tools for
                artistic expression.{'\n\n'}
                <Text style={styles.boldText}>Talented Artists:</Text>{' '}
                established artists with teaching experience providing
                outstanding instruction and inspiring young people to stay the
                creative course.
              </Text>
            </Card.Content>
          </Card>

          {coreValues.map((value, index) => (
            <Card key={index} style={styles.valueCard}>
              <Card.Content style={styles.valueContent}>
                <View style={styles.valueHeader}>
                  <View
                    style={[styles.valueIcon, { backgroundColor: value.color }]}
                  >
                    <Text style={styles.valueIconText}>{value.icon}</Text>
                  </View>
                  <Text variant="titleLarge" style={styles.valueTitle}>
                    {value.title}
                  </Text>
                </View>
                <Text variant="bodyLarge" style={styles.valueDescription}>
                  {value.description}
                </Text>
              </Card.Content>
            </Card>
          ))}
        </View>

        {/* Features Section */}
        <View style={styles.section}>
          <Card style={styles.featuresCard}>
            <Card.Content>
              <Text variant="headlineSmall" style={styles.sectionTitle}>
                Program Features
              </Text>
              <Divider style={styles.divider} />

              <View style={styles.featuresList}>
                <View style={styles.featureItem}>
                  <Text style={styles.featureIcon}>🎯</Text>
                  <Text variant="bodyLarge" style={styles.featureText}>
                    California standards-aligned curriculum
                  </Text>
                </View>

                <View style={styles.featureItem}>
                  <Text style={styles.featureIcon}>🏫</Text>
                  <Text variant="bodyLarge" style={styles.featureText}>
                    On-campus enrichment programs
                  </Text>
                </View>

                <View style={styles.featureItem}>
                  <Text style={styles.featureIcon}>👥</Text>
                  <Text variant="bodyLarge" style={styles.featureText}>
                    Tailored to unique school partnerships
                  </Text>
                </View>

                <View style={styles.featureItem}>
                  <Text style={styles.featureIcon}>📚</Text>
                  <Text variant="bodyLarge" style={styles.featureText}>
                    Academic tutoring and acceleration
                  </Text>
                </View>

                <View style={styles.featureItem}>
                  <Text style={styles.featureIcon}>♿</Text>
                  <Text variant="bodyLarge" style={styles.featureText}>
                    All programs are accessible
                  </Text>
                </View>
              </View>
            </Card.Content>
          </Card>
        </View>

        {/* CTA Section */}
        <View style={styles.section}>
          <View style={styles.ctaSection}>
            <Text variant="headlineSmall" style={styles.ctaTitle}>
              Ready to Join B.E.A.R.?
            </Text>
            <Text variant="bodyLarge" style={styles.ctaDescription}>
              Start your journey with creative arts and social-emotional
              learning
            </Text>
            <View style={styles.ctaButtons}>
              <Button
                mode="contained"
                onPress={() => navigateToAuth('Register')}
                style={styles.ctaPrimaryButton}
                labelStyle={styles.buttonLabel}
              >
                Create Account
              </Button>
              <Button
                mode="text"
                onPress={() => navigateToAuth('Login')}
                style={styles.ctaSecondaryButton}
                labelStyle={styles.ctaSecondaryButtonLabel}
              >
                Already have an account?
              </Button>
            </View>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text variant="bodyMedium" style={styles.footerText}>
            Building Equity, Aspiration, Resilience, Inc.
          </Text>
          <Text variant="bodySmall" style={styles.footerSubtext}>
            Los Angeles, California
          </Text>
          <Text variant="bodySmall" style={styles.footerSubtext}>
            A California Nonprofit Public Benefit Corporation
          </Text>

          {/* Auth Buttons in Footer */}
          <View style={styles.footerAuthButtons}>
            <Button
              mode="contained"
              onPress={() => navigateToAuth('Register')}
              style={styles.footerPrimaryButton}
              labelStyle={styles.footerButtonLabel}
            >
              Join B.E.A.R.
            </Button>
            <Button
              mode="outlined"
              onPress={() => navigateToAuth('Login')}
              style={styles.footerSecondaryButton}
              labelStyle={styles.footerSecondaryButtonLabel}
            >
              Sign In
            </Button>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f6f3',
  },
  heroSection: {
    paddingHorizontal: 20,
    paddingVertical: 40,
    minHeight: 400,
    justifyContent: 'center',
    backgroundColor: '#2c5f7d',
  },
  heroContent: {
    alignItems: 'center',
  },
  heroTitle: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  heroSubtitle: {
    color: '#fff',
    textAlign: 'center',
    marginBottom: 16,
    opacity: 0.9,
  },
  heroDescription: {
    color: '#fff',
    textAlign: 'center',
    marginBottom: 32,
    opacity: 0.9,
    lineHeight: 24,
  },
  heroButtons: {
    flexDirection: 'row',
    gap: 16,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  primaryButton: {
    backgroundColor: '#d4a574',
    paddingHorizontal: 24,
    paddingVertical: 8,
  },
  secondaryButton: {
    borderColor: '#e8dcc8',
    paddingHorizontal: 24,
    paddingVertical: 8,
  },
  buttonLabel: {
    color: '#2c3e50',
    fontWeight: 'bold',
  },
  secondaryButtonLabel: {
    color: '#fff',
    fontWeight: 'bold',
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    textAlign: 'center',
    marginBottom: 8,
    fontWeight: 'bold',
    color: '#2c5f7d',
  },
  sectionSubtitle: {
    textAlign: 'center',
    marginBottom: 24,
    color: '#5a6c7d',
  },
  missionCard: {
    elevation: 4,
    backgroundColor: '#fff',
  },
  missionContent: {
    padding: 24,
    alignItems: 'center',
  },
  missionText: {
    textAlign: 'center',
    lineHeight: 24,
    color: '#2d3436',
  },
  programsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'space-between',
  },
  programCard: {
    width: (width - 60) / 2,
    elevation: 2,
    backgroundColor: '#fff',
    borderLeftWidth: 4,
    marginBottom: 12,
  },
  programContent: {
    alignItems: 'center',
    padding: 16,
  },
  programIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  programName: {
    textAlign: 'center',
    fontWeight: '600',
    color: '#2c5f7d',
    marginBottom: 8,
  },
  programDescription: {
    textAlign: 'center',
    fontSize: 12,
    color: '#5a6c7d',
    lineHeight: 16,
  },
  valueCard: {
    marginBottom: 16,
    elevation: 2,
    backgroundColor: '#fff',
  },
  valueContent: {
    padding: 20,
  },
  valueHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  valueIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  valueIconText: {
    fontSize: 24,
  },
  valueTitle: {
    fontWeight: 'bold',
    color: '#2c5f7d',
  },
  valueDescription: {
    lineHeight: 22,
    color: '#5a6c7d',
  },
  featuresCard: {
    elevation: 4,
    backgroundColor: '#fff',
  },
  divider: {
    marginVertical: 16,
  },
  featuresList: {
    gap: 16,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featureIcon: {
    fontSize: 24,
    marginRight: 16,
    width: 32,
  },
  featureText: {
    flex: 1,
    color: '#2c5f7d',
  },
  ctaSection: {
    padding: 32,
    borderRadius: 16,
    alignItems: 'center',
    backgroundColor: '#2c5f7d',
  },
  ctaTitle: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  ctaDescription: {
    color: '#fff',
    textAlign: 'center',
    marginBottom: 24,
    opacity: 0.9,
  },
  ctaButtons: {
    alignItems: 'center',
    gap: 12,
  },
  ctaPrimaryButton: {
    backgroundColor: '#d4a574',
    paddingHorizontal: 32,
    paddingVertical: 8,
  },
  ctaSecondaryButton: {
    paddingHorizontal: 16,
  },
  ctaSecondaryButtonLabel: {
    color: '#fff',
    textDecorationLine: 'underline',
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
    marginBottom: 4,
  },
  visionTitle: {
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#2d3436',
  },
  visionText: {
    lineHeight: 20,
    color: '#636e72',
  },
  approachCard: {
    marginBottom: 24,
    elevation: 2,
    backgroundColor: '#fff',
  },
  approachTitle: {
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#2d3436',
  },
  approachText: {
    lineHeight: 22,
    color: '#636e72',
  },
  boldText: {
    fontWeight: 'bold',
    color: '#2d3436',
  },
  learnMoreLabel: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  // Enhanced Hero Styles
  heroOverlay: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 40,
    justifyContent: 'center',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  bearIcon: {
    fontSize: 64,
    marginRight: 16,
  },
  logoTextContainer: {
    alignItems: 'flex-start',
  },
  heroAcronym: {
    color: '#fff',
    opacity: 0.9,
    marginTop: -8,
  },
  heroMainTitle: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 16,
    lineHeight: 40,
  },
  heroTagline: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  taglineIcon: {
    fontSize: 20,
    marginHorizontal: 8,
  },
  taglineText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
    opacity: 0.95,
  },
  heroStats: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 32,
    paddingHorizontal: 20,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.9,
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    marginHorizontal: 16,
  },
  // Enhanced Mission & Vision Styles
  missionVisionContainer: {
    alignItems: 'center',
  },
  missionVisionMainTitle: {
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#2d3436',
  },
  missionVisionSubtitle: {
    textAlign: 'center',
    marginBottom: 32,
    opacity: 0.8,
    color: '#636e72',
    lineHeight: 24,
  },
  enhancedMissionCard: {
    elevation: 6,
    backgroundColor: '#fff',
    marginBottom: 24,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  missionIconContainer: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#2c5f7d',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    zIndex: 1,
  },
  missionIcon: {
    fontSize: 28,
  },
  enhancedMissionContent: {
    padding: 24,
    paddingTop: 32,
    paddingRight: 84,
  },
  missionHeader: {
    marginBottom: 16,
  },
  enhancedSectionTitle: {
    fontWeight: 'bold',
    color: '#2c5f7d',
    marginBottom: 8,
  },
  missionBadge: {
    fontSize: 12,
    color: '#2c5f7d',
    backgroundColor: '#e8dcc8',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
    fontWeight: 'bold',
  },
  enhancedMissionText: {
    lineHeight: 26,
    color: '#5a6c7d',
    marginBottom: 20,
  },
  missionHighlights: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    gap: 12,
  },
  highlightItem: {
    alignItems: 'center',
    flex: 1,
    minWidth: 80,
  },
  highlightIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  highlightText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#5a6c7d',
    textAlign: 'center',
  },
  enhancedVisionCard: {
    elevation: 6,
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  visionIconContainer: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#d4a574',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    zIndex: 1,
  },
  visionIcon: {
    fontSize: 28,
  },
  enhancedVisionContent: {
    padding: 24,
    paddingTop: 32,
    paddingRight: 84,
  },
  visionHeader: {
    marginBottom: 16,
  },
  visionBadge: {
    fontSize: 12,
    color: '#2c5f7d',
    backgroundColor: '#e8dcc8',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
    fontWeight: 'bold',
  },
  enhancedVisionText: {
    lineHeight: 26,
    color: '#5a6c7d',
    marginBottom: 20,
  },
  visionGoals: {
    gap: 16,
  },
  goalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f6f3',
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#d4a574',
  },
  goalNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#d4a574',
    marginRight: 16,
    width: 32,
  },
  goalText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#2d3436',
  },
  // Footer Auth Button Styles
  footerAuthButtons: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 24,
    justifyContent: 'center',
  },
  footerPrimaryButton: {
    backgroundColor: '#d4a574',
    paddingVertical: 8,
    paddingHorizontal: 24,
    borderRadius: 24,
  },
  footerButtonLabel: {
    color: '#2c3e50',
    fontWeight: 'bold',
    fontSize: 16,
  },
  footerSecondaryButton: {
    borderColor: '#2c5f7d',
    paddingVertical: 8,
    paddingHorizontal: 24,
    borderRadius: 24,
  },
  footerSecondaryButtonLabel: {
    color: '#2c5f7d',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
