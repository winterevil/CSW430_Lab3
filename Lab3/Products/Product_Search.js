import React, { useState } from 'react';
import { View, StyleSheet, FlatList, Image } from 'react-native';
import { Card, Button, Text, TextInput } from 'react-native-paper';

export default function ProductSearch() {
    const [data, setData] = useState([]);
    const [value, setValue] = useState('');
    const searchProduct = () => {
        let filePath = 'https://dummyjson.com/products';
        if (value !== '') {
            filePath = 'https://dummyjson.com/products/search?q=' + value;
        }
        fetch(filePath)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Network response was not ok");
                }
                return response.json();
            })
            .then((d) => {
                console.log("Lê Thành Long");
                console.log(d.products);
                setData(d.products);
            })
            .catch((error) => {
                console.error("Error fetching data:", error);
            })
    };

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Search products</Text>
            <TextInput placeholder='Enter keyword...' value={value} onChangeText={setValue}
                mode="outlined" style={styles.input} />
            <Button mode="contained" onPress={searchProduct} style={styles.button}>SEARCH</Button>
            <FlatList data={data} keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.list} renderItem={({ item }) => (
                    <Card style={styles.card}>
                        <Card.Content><Text style={styles.detailTitle}>Product Detail</Text>
                            <Image source={{ uri: item.thumbnail }} style={styles.image} />
                            <View style={styles.textBox}>
                                <Text style={styles.title}>Title: {item.title}</Text>
                                <Text>Description: {item.description}</Text>
                                <Text>Price: ${item.price}</Text>
                                <Text style={styles.discount}>Discount: {item.discountPercentage}% off</Text>
                                <Text>Rating: {item.rating}</Text>
                                <Text>Stock: {item.stock}</Text>
                                <Text>Brand: {item.brand}</Text>
                                <Text>Category: {item.category}</Text>
                            </View>
                        </Card.Content>
                    </Card>
                )} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 10, backgroundColor: '#f8f8f8', marginTop: 25 },
    header: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
    input: { marginBottom: 10 },
    button: { marginBottom: 10 },
    list: { paddingBottom: 20 },
    card: {
        backgroundColor: 'white',
        marginBottom: 12,
        borderRadius: 8,
        elevation: 2,
        overflow: 'hidden',
    },
    detailTitle: {
        backgroundColor: '#e0e0e0',
        padding: 6,
        fontWeight: 'bold',
    },
    image: {
        width: '100%',
        height: 180,
        resizeMode: 'cover',
    },
    textBox: {
        padding: 10,
    },
    title: {
        fontWeight: 'bold',
    },
    discount: {
        color: 'green',
        fontWeight: '600',
    },
});