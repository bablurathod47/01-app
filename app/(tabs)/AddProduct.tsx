import React, { useState } from "react";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity
} from "react-native";
import { supabase } from "../supabase";

export default function AddProduct() {
    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState("");

    async function addProduct() {
        if (!title || !price || !description || !image) {
            Alert.alert("Error", "Please fill all fields");
            return;
        }

        const { error } = await supabase.from("products").insert([
            {
                title,
                price: Number(price),
                description,
                image,
            },
        ]);

        if (error) {
            Alert.alert("Error", error.message);
            return;
        }

        Alert.alert("Success", "Product Added Successfully");

        setTitle("");
        setPrice("");
        setDescription("");
        setImage("");
    }

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.heading}>Add New Product</Text>

            <TextInput
                placeholder="Product Title"
                value={title}
                onChangeText={setTitle}
                style={styles.input}
            />

            <TextInput
                placeholder="Price"
                keyboardType="numeric"
                value={price}
                onChangeText={setPrice}
                style={styles.input}
            />

            <TextInput
                placeholder="Description"
                value={description}
                onChangeText={setDescription}
                multiline
                style={[styles.input, { height: 100 }]}
            />

            <TextInput
                placeholder="Image URL"
                value={image}
                onChangeText={setImage}
                style={styles.input}
            />

            <TouchableOpacity style={styles.button} onPress={addProduct}>
                <Text style={styles.buttonText}>Add Product</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: "#F5F5F5",
        flexGrow: 1,
    },

    heading: {
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 25,
    },

    input: {
        backgroundColor: "#fff",
        borderRadius: 10,
        padding: 15,
        marginBottom: 15,
        fontSize: 16,
        borderWidth: 1,
        borderColor: "#ddd",
    },

    button: {
        backgroundColor: "#4F46E5",
        padding: 16,
        borderRadius: 10,
        alignItems: "center",
        marginTop: 10,
    },

    buttonText: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "bold",
    },
});