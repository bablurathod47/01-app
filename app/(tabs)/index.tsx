import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import { router } from "expo-router";

const featuredProducts = [
  {
    id: "1",
    title: "Classic White T-Shirt",
    price: "₹499",
    description: "Comfortable cotton t-shirt.",
    image: "https://picsum.photos/200?random=1",
  },
  {
    id: "2",
    title: "Blue Denim Jeans",
    price: "₹1499",
    description: "Slim fit denim jeans.",
    image: "https://picsum.photos/200?random=2",
  },
  {
    id: "3",
    title: "Black Hoodie",
    price: "₹1999",
    description: "Warm and stylish hoodie.",
    image: "https://picsum.photos/200?random=3",
  },
  {
    id: "4",
    title: "Casual Shirt",
    price: "₹999",
    description: "Perfect for everyday wear.",
    image: "https://picsum.photos/200?random=4",
  },
  {
    id: "5",
    title: "Sports Jacket",
    price: "₹2499",
    description: "Premium quality jacket.",
    image: "https://picsum.photos/200?random=5",
  },
  {
    id: "6",
    title: "Cargo Pants",
    price: "₹1799",
    description: "Modern cargo style.",
    image: "https://picsum.photos/200?random=6",
  },
  {
    id: "7",
    title: "Summer Shorts",
    price: "₹799",
    description: "Lightweight shorts.",
    image: "https://picsum.photos/200?random=7",
  },
  {
    id: "8",
    title: "Leather Jacket",
    price: "₹3999",
    description: "Premium leather jacket.",
    image: "https://picsum.photos/200?random=8",
  },
];

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>

      <View style={styles.hero}>
        <Text style={styles.title}>Fashion Store</Text>
        <Text style={styles.tagline}>
          Discover the latest fashion at the best prices.
        </Text>

        <Image
          source={{
            uri: "https://picsum.photos/600/300",
          }}
          style={styles.heroImage}
        />
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={styles.box}
          onPress={() => router.push("/shop")}
        >
          <Text style={styles.boxTitle}>🛍 Shop</Text>
          <Text>Browse Products</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.box}
          onPress={() => router.push("/AddProduct")}
        >
          <Text style={styles.boxTitle}>➕ Add Product</Text>
          <Text>Add New Clothes</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.heading}>Featured Products</Text>

      {featuredProducts.map((item) => (
        <View key={item.id} style={styles.card}>
          <Image source={{ uri: item.image }} style={styles.image} />

          <View style={{ flex: 1 }}>
            <Text style={styles.productTitle}>{item.title}</Text>

            <Text style={styles.price}>{item.price}</Text>

            <Text>{item.description}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },

  hero: {
    padding: 20,
    backgroundColor: "#4F46E5",
  },

  title: {
    fontSize: 30,
    color: "#fff",
    fontWeight: "bold",
  },

  tagline: {
    color: "#fff",
    marginTop: 8,
    marginBottom: 15,
    fontSize: 16,
  },

  heroImage: {
    width: "100%",
    height: 220,
    borderRadius: 12,
  },

  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    margin: 15,
  },

  box: {
    backgroundColor: "#fff",
    width: "47%",
    padding: 18,
    borderRadius: 12,
    elevation: 4,
  },

  boxTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },

  heading: {
    fontSize: 24,
    fontWeight: "bold",
    marginHorizontal: 15,
    marginBottom: 10,
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    marginHorizontal: 15,
    marginBottom: 15,
    borderRadius: 12,
    padding: 10,
    elevation: 3,
  },

  image: {
    width: 100,
    height: 100,
    borderRadius: 10,
    marginRight: 12,
  },

  productTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },

  price: {
    color: "green",
    fontSize: 17,
    fontWeight: "bold",
    marginVertical: 5,
  },
});