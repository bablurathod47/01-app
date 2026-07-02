import { useFocusEffect } from "expo-router";
import React, { useCallback, useState } from "react";
import {
    FlatList,
    Image,
    RefreshControl,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { supabase } from "../supabase";

type Product = {
    id: string;
    title: string;
    price: number;
    description: string;
    image: string;
};

export default function ShopScreen() {
    const [products, setProducts] = useState<Product[]>([]);
    const [refreshing, setRefreshing] = useState(false);

    async function fetchProducts() {
        const { data, error } = await supabase
            .from("products")
            .select("*")
            .order("id", { ascending: false });

        if (!error) {
            setProducts(data ?? []);
        } else {
            console.log(error);
        }
    }

    useFocusEffect(
        useCallback(() => {
            fetchProducts();
        }, [])
    );

    async function onRefresh() {
        setRefreshing(true);
        await fetchProducts();
        setRefreshing(false);
    }

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Clothing Shop</Text>

            <FlatList
                data={products}
                keyExtractor={(item) => item.id.toString()}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                    />
                }
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Image
                            source={{ uri: item.image }}
                            style={styles.image}
                        />

                        <View style={{ flex: 1 }}>
                            <Text style={styles.title}>{item.title}</Text>

                            <Text style={styles.price}>
                                ₹{item.price}
                            </Text>

                            <Text style={styles.description}>
                                {item.description}
                            </Text>
                        </View>
                    </View>
                )}
                ListEmptyComponent={
                    <Text style={{ textAlign: "center", marginTop: 40 }}>
                        No Products Available
                    </Text>
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5F5F5",
        padding: 15,
    },

    heading: {
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 15,
    },

    card: {
        flexDirection: "row",
        backgroundColor: "#fff",
        marginBottom: 15,
        borderRadius: 12,
        padding: 10,
        elevation: 3,
    },

    image: {
        width: 110,
        height: 110,
        borderRadius: 10,
        marginRight: 12,
    },

    title: {
        fontSize: 18,
        fontWeight: "bold",
    },

    price: {
        color: "green",
        fontSize: 18,
        fontWeight: "bold",
        marginVertical: 6,
    },

    description: {
        color: "#555",
    },
});