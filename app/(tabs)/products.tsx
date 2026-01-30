import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  Dimensions,
  Animated,
  Pressable,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useQuery } from 'urql';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ProductDetailModal } from '@/components/ProductDetailModal';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width - 48;

const GET_PRODUCTS = `
  query GetProducts {
    products {
      id
      name
      price
      imageUrl
      category
      description
    }
  }
`;

interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
  description: string;
}

interface ProductsData {
  products: Product[];
}

const ProductCard = ({
  item,
  index,
  colorScheme,
  onPress,
}: {
  item: Product;
  index: number;
  colorScheme: string;
  onPress: () => void;
}) => {
  const [scale] = useState(new Animated.Value(1));
  const isEven = index % 2 === 0;

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.97,
      useNativeDriver: true,
      friction: 8,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      friction: 8,
    }).start();
  };

  return (
    <Pressable
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={onPress}
    >
      <Animated.View
        style={[
          styles.card,
          {
            backgroundColor: colorScheme === 'dark' ? '#1a1614' : '#FEFDFB',
            transform: [{ scale }],
          },
        ]}
      >
        {/* Image with dramatic overlay */}
        <View style={[styles.imageContainer, isEven ? styles.imageLeft : styles.imageRight]}>
          <Image
            source={{ uri: item.imageUrl }}
            style={styles.image}
            contentFit="cover"
            transition={400}
            placeholder={require('@/assets/images/partial-react-logo.png')}
          />

          {/* Dramatic gradient overlay */}
          <LinearGradient
            colors={
              colorScheme === 'dark'
                ? ['rgba(26, 22, 20, 0)', 'rgba(26, 22, 20, 0.6)', 'rgba(26, 22, 20, 0.95)']
                : ['rgba(254, 253, 251, 0)', 'rgba(254, 253, 251, 0.4)', 'rgba(254, 253, 251, 0.9)']
            }
            style={styles.imageGradient}
          />

          {/* Floating price tag with glassmorphism */}
          <View style={[styles.priceTag, isEven ? styles.priceTagRight : styles.priceTagLeft]}>
            <BlurView
              intensity={colorScheme === 'dark' ? 30 : 60}
              tint={colorScheme === 'dark' ? 'dark' : 'light'}
              style={styles.priceBlur}
            >
              <LinearGradient
                colors={
                  colorScheme === 'dark'
                    ? ['rgba(212, 163, 115, 0.3)', 'rgba(212, 163, 115, 0.15)']
                    : ['rgba(212, 163, 115, 0.4)', 'rgba(212, 163, 115, 0.2)']
                }
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.priceGradient}
              >
                <Text
                  style={[
                    styles.price,
                    { color: colorScheme === 'dark' ? '#D4A373' : '#9D6B3F' },
                  ]}
                >
                  ${item.price.toFixed(2)}
                </Text>
              </LinearGradient>
            </BlurView>
          </View>
        </View>

        {/* Product info with editorial typography */}
        <View style={styles.cardContent}>
          {/* Decorative line */}
          <View
            style={[
              styles.decorativeLine,
              { backgroundColor: colorScheme === 'dark' ? '#D4A373' : '#9D6B3F' },
            ]}
          />

          <Text
            style={[
              styles.productName,
              { color: colorScheme === 'dark' ? '#FEFDFB' : '#1a1614' },
            ]}
            numberOfLines={2}
          >
            {item.name}
          </Text>

          {/* Category hint (derived from product type) */}
          <Text
            style={[
              styles.category,
              { color: colorScheme === 'dark' ? '#8C7A6B' : '#746A5F' },
            ]}
          >
            PREMIUM SELECTION
          </Text>
        </View>

        {/* Corner accent */}
        <View
          style={[
            styles.cornerAccent,
            { borderColor: colorScheme === 'dark' ? '#D4A373' : '#9D6B3F' },
          ]}
        />
      </Animated.View>
    </Pressable>
  );
};

export default function ProductsScreen() {
  const colorScheme = useColorScheme();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const [result, reexecuteQuery] = useQuery<ProductsData>({
    query: GET_PRODUCTS,
  });

  const { fetching, error, data } = result;

  const refetch = () => {
    reexecuteQuery({ requestPolicy: 'network-only' });
  };

  const handleProductPress = (product: Product) => {
    setSelectedProduct(product);
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    setTimeout(() => setSelectedProduct(null), 300);
  };

  if (error) {
    return (
      <View style={[styles.container, styles.centerContent, {
        backgroundColor: colorScheme === 'dark' ? '#0D0C0B' : '#FEFDFB'
      }]}>
        <Text style={[styles.errorText, { color: colorScheme === 'dark' ? '#D4A373' : '#9D6B3F' }]}>
          CONNECTION ERROR
        </Text>
        <View style={styles.errorDivider} />
        <Text style={[styles.errorDetail, { color: colorScheme === 'dark' ? '#8C7A6B' : '#746A5F' }]}>
          {error.message}
        </Text>
        <Text style={[styles.errorHint, { color: colorScheme === 'dark' ? '#5A5247' : '#9C9189' }]}>
          Ensure GraphQL server is running at http://localhost:4000
        </Text>
      </View>
    );
  }

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colorScheme === 'dark' ? '#0D0C0B' : '#F5F3F0' },
      ]}
    >
      {/* Elegant header with editorial styling */}
      <LinearGradient
        colors={
          colorScheme === 'dark'
            ? ['#1a1614', '#0D0C0B', 'rgba(13, 12, 11, 0)']
            : ['#FEFDFB', '#F5F3F0', 'rgba(245, 243, 240, 0)']
        }
        style={styles.gradientBackground}
      >
        <View style={styles.header}>
          {/* Issue number - editorial detail */}
          <Text style={[styles.issueNumber, { color: colorScheme === 'dark' ? '#5A5247' : '#9C9189' }]}>
            COLLECTION NO. 01
          </Text>

          {/* Large serif title */}
          <Text style={[styles.title, { color: colorScheme === 'dark' ? '#FEFDFB' : '#1a1614' }]}>
            Featured{'\n'}Products
          </Text>

          {/* Decorative accent line */}
          <View style={styles.titleAccent}>
            <View
              style={[
                styles.accentLine,
                { backgroundColor: colorScheme === 'dark' ? '#D4A373' : '#9D6B3F' },
              ]}
            />
            <Text style={[styles.subtitle, { color: colorScheme === 'dark' ? '#8C7A6B' : '#746A5F' }]}>
              Curated Excellence
            </Text>
          </View>
        </View>
      </LinearGradient>

      {fetching && !data ? (
        <View style={styles.centerContent}>
          <ActivityIndicator size="large" color={colorScheme === 'dark' ? '#D4A373' : '#9D6B3F'} />
          <Text style={[styles.loadingText, { color: colorScheme === 'dark' ? '#8C7A6B' : '#746A5F' }]}>
            Loading collection...
          </Text>
        </View>
      ) : (
        <FlatList
          data={data?.products || []}
          renderItem={({ item, index }) => (
            <ProductCard
              item={item}
              index={index}
              colorScheme={colorScheme ?? 'light'}
              onPress={() => handleProductPress(item)}
            />
          )}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={fetching}
              onRefresh={refetch}
              tintColor={colorScheme === 'dark' ? '#D4A373' : '#9D6B3F'}
            />
          }
        />
      )}

      {/* Product Detail Modal */}
      <ProductDetailModal
        visible={modalVisible}
        product={selectedProduct}
        colorScheme={colorScheme ?? 'light'}
        onClose={handleCloseModal}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradientBackground: {
    paddingTop: 70,
    paddingHorizontal: 28,
    paddingBottom: 32,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 28,
  },
  header: {
    marginBottom: 8,
  },
  issueNumber: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 2,
    marginBottom: 16,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 56,
    fontWeight: '300',
    letterSpacing: -2,
    lineHeight: 58,
    marginBottom: 20,
    fontFamily: 'serif', // React Native will use system serif
  },
  titleAccent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  accentLine: {
    width: 40,
    height: 2,
  },
  subtitle: {
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  listContent: {
    padding: 24,
    paddingTop: 8,
    gap: 32,
  },
  card: {
    width: CARD_WIDTH,
    borderRadius: 4,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.18,
    shadowRadius: 32,
    elevation: 12,
    borderWidth: 1,
    borderColor: 'rgba(212, 163, 115, 0.15)',
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: 360,
  },
  imageLeft: {
    // Base style
  },
  imageRight: {
    // Alternate positioning for variety
  },
  image: {
    width: '100%',
    height: '100%',
    backgroundColor: '#E8E6E3',
  },
  imageGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '60%',
  },
  priceTag: {
    position: 'absolute',
    bottom: 24,
    transform: [{ rotate: '-2deg' }],
    borderRadius: 2,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  priceTagLeft: {
    left: 24,
  },
  priceTagRight: {
    right: 24,
  },
  priceBlur: {
    overflow: 'hidden',
    borderRadius: 2,
  },
  priceGradient: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: 'rgba(212, 163, 115, 0.3)',
  },
  price: {
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: -1,
    fontFamily: 'serif',
  },
  cardContent: {
    padding: 24,
    paddingTop: 20,
  },
  decorativeLine: {
    width: 32,
    height: 1.5,
    marginBottom: 16,
  },
  productName: {
    fontSize: 24,
    fontWeight: '300',
    lineHeight: 32,
    letterSpacing: -0.5,
    marginBottom: 12,
    fontFamily: 'serif',
  },
  category: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  cornerAccent: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 32,
    height: 32,
    borderTopWidth: 2,
    borderRightWidth: 2,
  },
  errorText: {
    fontSize: 28,
    fontWeight: '300',
    marginBottom: 20,
    letterSpacing: -0.5,
    fontFamily: 'serif',
    textAlign: 'center',
  },
  errorDivider: {
    width: 40,
    height: 1,
    backgroundColor: '#D4A373',
    marginBottom: 20,
  },
  errorDetail: {
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 24,
    fontWeight: '400',
  },
  errorHint: {
    fontSize: 12,
    textAlign: 'center',
    fontStyle: 'italic',
    letterSpacing: 0.3,
  },
  loadingText: {
    marginTop: 20,
    fontSize: 15,
    fontWeight: '500',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
});
