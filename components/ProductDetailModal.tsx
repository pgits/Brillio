import React, { useEffect, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Modal,
  Pressable,
  Animated,
  Dimensions,
  ScrollView,
  StatusBar,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';

const { height } = Dimensions.get('window');

interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
  description: string;
}

interface ProductDetailModalProps {
  visible: boolean;
  product: Product | null;
  colorScheme: string;
  onClose: () => void;
}

export function ProductDetailModal({
  visible,
  product,
  colorScheme,
  onClose,
}: ProductDetailModalProps) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;

  useEffect(() => {
    if (visible) {
      // Entrance animation
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.spring(slideAnim, {
          toValue: 0,
          friction: 8,
          tension: 40,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 8,
          tension: 40,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      // Exit animation
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 50,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 0.95,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible, fadeAnim, slideAnim, scaleAnim]);

  if (!product) return null;

  const isDark = colorScheme === 'dark';

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <StatusBar
        backgroundColor="transparent"
        barStyle={isDark ? 'light-content' : 'dark-content'}
      />

      {/* Backdrop with blur */}
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Animated.View
          style={[
            styles.backdropBlur,
            {
              opacity: fadeAnim,
            },
          ]}
        >
          <BlurView
            intensity={isDark ? 40 : 60}
            tint={isDark ? 'dark' : 'light'}
            style={StyleSheet.absoluteFill}
          />
        </Animated.View>
      </Pressable>

      {/* Modal Content */}
      <Animated.View
        style={[
          styles.modalContainer,
          {
            opacity: fadeAnim,
            transform: [
              { translateY: slideAnim },
              { scale: scaleAnim },
            ],
          },
        ]}
      >
        <View
          style={[
            styles.modalContent,
            {
              backgroundColor: isDark ? '#1a1614' : '#FEFDFB',
            },
          ]}
        >
          {/* Close Button - Elegant X */}
          <Pressable
            style={[
              styles.closeButton,
              {
                backgroundColor: isDark
                  ? 'rgba(212, 163, 115, 0.15)'
                  : 'rgba(212, 163, 115, 0.2)',
              },
            ]}
            onPress={onClose}
          >
            <BlurView
              intensity={20}
              tint={isDark ? 'dark' : 'light'}
              style={styles.closeButtonBlur}
            >
              <View style={styles.closeIconContainer}>
                <View
                  style={[
                    styles.closeIconLine,
                    styles.closeIconLine1,
                    { backgroundColor: isDark ? '#D4A373' : '#9D6B3F' },
                  ]}
                />
                <View
                  style={[
                    styles.closeIconLine,
                    styles.closeIconLine2,
                    { backgroundColor: isDark ? '#D4A373' : '#9D6B3F' },
                  ]}
                />
              </View>
            </BlurView>
          </Pressable>

          <ScrollView
            showsVerticalScrollIndicator={false}
            bounces={true}
            contentContainerStyle={styles.scrollContent}
          >
            {/* Hero Image with Gradient Overlay */}
            <View style={styles.heroImageContainer}>
              <Image
                source={{ uri: product.imageUrl }}
                style={styles.heroImage}
                contentFit="cover"
                transition={500}
              />

              {/* Subtle vignette */}
              <LinearGradient
                colors={[
                  'transparent',
                  'transparent',
                  isDark ? 'rgba(26, 22, 20, 0.3)' : 'rgba(254, 253, 251, 0.3)',
                ]}
                style={styles.imageVignette}
              />

              {/* Category Badge */}
              <View style={styles.categoryBadge}>
                <BlurView
                  intensity={isDark ? 30 : 50}
                  tint={isDark ? 'dark' : 'light'}
                  style={styles.categoryBlur}
                >
                  <LinearGradient
                    colors={
                      isDark
                        ? ['rgba(212, 163, 115, 0.25)', 'rgba(212, 163, 115, 0.15)']
                        : ['rgba(212, 163, 115, 0.35)', 'rgba(212, 163, 115, 0.2)']
                    }
                    style={styles.categoryGradient}
                  >
                    <Text
                      style={[
                        styles.categoryText,
                        { color: isDark ? '#D4A373' : '#9D6B3F' },
                      ]}
                    >
                      {product.category.toUpperCase()}
                    </Text>
                  </LinearGradient>
                </BlurView>
              </View>
            </View>

            {/* Content Section */}
            <View style={styles.contentSection}>
              {/* Decorative Header Line */}
              <View style={styles.decorativeHeader}>
                <View
                  style={[
                    styles.headerLine,
                    { backgroundColor: isDark ? '#D4A373' : '#9D6B3F' },
                  ]}
                />
                <Text
                  style={[
                    styles.editionLabel,
                    { color: isDark ? '#5A5247' : '#9C9189' },
                  ]}
                >
                  PREMIUM SELECTION
                </Text>
              </View>

              {/* Product Name */}
              <Text
                style={[
                  styles.productName,
                  { color: isDark ? '#FEFDFB' : '#1a1614' },
                ]}
              >
                {product.name}
              </Text>

              {/* Price with ornamental frame */}
              <View style={styles.priceFrame}>
                <View
                  style={[
                    styles.priceCorner,
                    styles.priceCornerTL,
                    { borderColor: isDark ? '#D4A373' : '#9D6B3F' },
                  ]}
                />
                <View
                  style={[
                    styles.priceCorner,
                    styles.priceCornerTR,
                    { borderColor: isDark ? '#D4A373' : '#9D6B3F' },
                  ]}
                />
                <View
                  style={[
                    styles.priceCorner,
                    styles.priceCornerBL,
                    { borderColor: isDark ? '#D4A373' : '#9D6B3F' },
                  ]}
                />
                <View
                  style={[
                    styles.priceCorner,
                    styles.priceCornerBR,
                    { borderColor: isDark ? '#D4A373' : '#9D6B3F' },
                  ]}
                />

                <Text
                  style={[
                    styles.price,
                    { color: isDark ? '#D4A373' : '#9D6B3F' },
                  ]}
                >
                  ${product.price.toFixed(2)}
                </Text>
              </View>

              {/* Divider */}
              <View style={styles.divider}>
                <View
                  style={[
                    styles.dividerLine,
                    { backgroundColor: isDark ? '#3A342F' : '#E8E6E3' },
                  ]}
                />
                <View style={styles.dividerDiamond}>
                  <View
                    style={[
                      styles.diamond,
                      { backgroundColor: isDark ? '#D4A373' : '#9D6B3F' },
                    ]}
                  />
                </View>
                <View
                  style={[
                    styles.dividerLine,
                    { backgroundColor: isDark ? '#3A342F' : '#E8E6E3' },
                  ]}
                />
              </View>

              {/* Description Section */}
              <View style={styles.descriptionSection}>
                <Text
                  style={[
                    styles.descriptionLabel,
                    { color: isDark ? '#8C7A6B' : '#746A5F' },
                  ]}
                >
                  ABOUT THIS PRODUCT
                </Text>

                <Text
                  style={[
                    styles.description,
                    { color: isDark ? '#C5BAB0' : '#4A443E' },
                  ]}
                >
                  {product.description}
                </Text>
              </View>

              {/* Bottom Ornament */}
              <View style={styles.bottomOrnament}>
                <View
                  style={[
                    styles.ornamentLine,
                    { backgroundColor: isDark ? '#D4A373' : '#9D6B3F' },
                  ]}
                />
              </View>
            </View>
          </ScrollView>
        </View>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1,
  },
  backdropBlur: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  modalContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
    paddingHorizontal: 16,
    paddingVertical: 40,
  },
  modalContent: {
    width: '100%',
    maxWidth: 500,
    maxHeight: height * 0.9,
    borderRadius: 8,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.3,
    shadowRadius: 40,
    elevation: 20,
    borderWidth: 1,
    borderColor: 'rgba(212, 163, 115, 0.2)',
  },
  closeButton: {
    position: 'absolute',
    top: 20,
    right: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    zIndex: 10,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(212, 163, 115, 0.3)',
  },
  closeButtonBlur: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeIconContainer: {
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeIconLine: {
    position: 'absolute',
    width: 20,
    height: 2,
    borderRadius: 1,
  },
  closeIconLine1: {
    transform: [{ rotate: '45deg' }],
  },
  closeIconLine2: {
    transform: [{ rotate: '-45deg' }],
  },
  scrollContent: {
    paddingBottom: 40,
  },
  heroImageContainer: {
    width: '100%',
    height: 400,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
    backgroundColor: '#E8E6E3',
  },
  imageVignette: {
    ...StyleSheet.absoluteFillObject,
  },
  categoryBadge: {
    position: 'absolute',
    top: 24,
    left: 24,
    borderRadius: 4,
    overflow: 'hidden',
  },
  categoryBlur: {
    overflow: 'hidden',
    borderRadius: 4,
  },
  categoryGradient: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: 'rgba(212, 163, 115, 0.3)',
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  contentSection: {
    padding: 32,
    paddingTop: 28,
  },
  decorativeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
  },
  headerLine: {
    width: 32,
    height: 2,
  },
  editionLabel: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 2,
  },
  productName: {
    fontSize: 36,
    fontWeight: '300',
    lineHeight: 44,
    letterSpacing: -1,
    marginBottom: 28,
    fontFamily: 'serif',
  },
  priceFrame: {
    position: 'relative',
    alignSelf: 'flex-start',
    paddingVertical: 20,
    paddingHorizontal: 32,
    marginBottom: 32,
  },
  priceCorner: {
    position: 'absolute',
    width: 20,
    height: 20,
  },
  priceCornerTL: {
    top: 0,
    left: 0,
    borderTopWidth: 2,
    borderLeftWidth: 2,
  },
  priceCornerTR: {
    top: 0,
    right: 0,
    borderTopWidth: 2,
    borderRightWidth: 2,
  },
  priceCornerBL: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 2,
    borderLeftWidth: 2,
  },
  priceCornerBR: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 2,
    borderRightWidth: 2,
  },
  price: {
    fontSize: 48,
    fontWeight: '300',
    letterSpacing: -2,
    fontFamily: 'serif',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
    gap: 16,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  dividerDiamond: {
    width: 12,
    height: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  diamond: {
    width: 8,
    height: 8,
    transform: [{ rotate: '45deg' }],
  },
  descriptionSection: {
    marginBottom: 32,
  },
  descriptionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 16,
  },
  description: {
    fontSize: 17,
    lineHeight: 28,
    fontWeight: '400',
    letterSpacing: 0.2,
  },
  bottomOrnament: {
    alignItems: 'center',
    marginTop: 12,
  },
  ornamentLine: {
    width: 60,
    height: 2,
  },
});
