import React from 'react';
import { View, Text, StyleSheet, Dimensions, Pressable, TouchableOpacity } from 'react-native';
import Animated, { 
  useSharedValue, useAnimatedStyle, withSpring, withSequence, 
  withTiming, useAnimatedScrollHandler 
} from 'react-native-reanimated';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import { RootState } from '../store';
import CarouselItem from '../components/CarouselItem';

const { width } = Dimensions.get('window');

export const DetailScreen = ({ route, navigation }: any) => {
  const { product } = route.params;
  const dispatch = useDispatch();
  const cartCount = useSelector((state: RootState) => state.cart.items.length);
  
  const scrollX = useSharedValue(0);
  const onScroll = useAnimatedScrollHandler((e) => {
    scrollX.value = e.contentOffset.x;
  });

  // Badge/Fly animation values
  const cartScale = useSharedValue(1);
  const flyOpacity = useSharedValue(0);
  const flyY = useSharedValue(0);

  const handleAddToCart = () => {
    // Reset and Trigger Fly
    flyY.value = 0; flyOpacity.value = 1;
    flyY.value = withTiming(-600, { duration: 600 });
    flyOpacity.value = withTiming(0, { duration: 600 });

    // Badge Feedback
    dispatch(addToCart(product.id));
    cartScale.value = withSequence(withSpring(1.5), withSpring(1));
  };

  const badgeStyle = useAnimatedStyle(() => ({
    transform: [{ scale: cartScale.value }]
  }));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Animated.View style={[styles.cartContainer, badgeStyle]}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{cartCount}</Text>
          </View>
          <Text style={styles.cartIcon}>🛒</Text>
        </Animated.View>
      </View>

      <View style={{ height: 400 }}>
        <Animated.FlatList
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          data={product.images}
          onScroll={onScroll}
          scrollEventThrottle={16}
          keyExtractor={(_, index) => index.toString()}
          renderItem={({ item, index }) => (
            <CarouselItem 
              source={item} 
              index={index} 
              scrollX={scrollX}
              sharedTag={index === 0 ? `img-${product.id}` : undefined}
            />
          )}
        />
        <View style={styles.dotsContainer}>
          {product.images.map((_: any, i: number) => (
            <Dot key={i} index={i} scrollX={scrollX} />
          ))}
        </View>
      </View>

      <Animated.View style={[styles.flyer, { 
        opacity: flyOpacity, 
        transform: [{ translateY: flyY }] 
      }]} />

      <View style={styles.content}>
        <Text style={styles.title}>{product.name}</Text>
        <Text style={styles.price}>{product.price}</Text>
        <Pressable style={styles.btn} onPress={handleAddToCart}>
          <Text style={styles.btnText}>Add to Cart</Text>
        </Pressable>
      </View>
    </View>
  );
};

const Dot = ({ index, scrollX }: { index: number; scrollX: any }) => {
  const dotStyle = useAnimatedStyle(() => {
    const isActive = scrollX.value >= index * width - width / 2 && scrollX.value < index * width + width / 2;
    return {
      opacity: isActive ? 1 : 0.3,
      transform: [{ scale: isActive ? 1.2 : 1 }],
      backgroundColor: isActive ? '#000' : '#fff',
    };
  });
  return <Animated.View style={[styles.dot, dotStyle]} />;
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { height: 60, paddingHorizontal: 20, marginBottom: 15, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  backBtn: {top: -6},
  backText: { fontSize: 28, color: '#000' },
  cartContainer: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  cartIcon: { fontSize: 24 },
  badge: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center' },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: 'bold' },
  content: { padding: 25 },
  title: { fontSize: 32, fontWeight: '800' },
  price: { fontSize: 22, color: '#666', marginTop: 5 },
  btn: { backgroundColor: '#000', padding: 20, borderRadius: 16, alignItems: 'center', marginTop: 30 },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  flyer: { position: 'absolute', bottom: 100, alignSelf: 'center', width: 20, height: 20, backgroundColor: 'black', borderRadius: 10, zIndex: 10 },
  dotsContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', position: 'absolute', bottom: 20, width: '100%' },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#fff', borderWidth: 1.5, borderColor: '#000', marginHorizontal: 4 },
});