import React from 'react';
import { FlatList, TouchableOpacity, Text, StyleSheet, Dimensions, View, Image } from 'react-native';

const { width } = Dimensions.get('window');
import { PRODUCTS } from '../data/mockProductsData';

export const GalleryScreen = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Products Gallery</Text>
      <FlatList
        data={PRODUCTS}
        numColumns={2}
        contentContainerStyle={styles.list}
        renderItem={({ item, index }) => (
          <View style={styles.card}>
            <TouchableOpacity 
              activeOpacity={0.9}
              onPress={() => navigation.navigate('Details', { product: item })}
            >
              <Image
                source={item.images[0]} 
                style={styles.image}
              />
              <View style={styles.textContainer}>
                <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
                <Text style={styles.price}>{item.price}</Text>
              </View>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  heading: { fontSize: 28, fontWeight: '800', padding: 20, paddingBottom: 10, textAlign: 'center' },
  list: { padding: 10 },
  card: { width: (width - 40) / 2, margin: 5, backgroundColor: '#F8F8F8', borderRadius: 16 },
  image: { width: (width - 40) / 2, height: 180, backgroundColor: '#E0E0E0', borderTopLeftRadius: 16, borderTopRightRadius: 16 },
  textContainer: { padding: 10 },
  name: { fontWeight: '700', fontSize: 14 },
  price: { color: '#888', marginTop: 4 },
});