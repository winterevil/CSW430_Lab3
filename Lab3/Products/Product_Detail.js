import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Image, ScrollView } from 'react-native';
import { Card, Text, Button } from 'react-native-paper';

export default function ProductDetail() {
    const [data, setData] = useState([]);
    const filePath = 'https://dummyjson.com/products/2';
    useEffect(() => {
        fetch(filePath)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Network response was not ok");
                }
                return response.json();
            })
            .then((d) => {
                console.log("Lê Thành Long");
                console.log(d);
                setData(d);
            })
            .catch((error) => {
                console.error("Error fetching data:", error);
            })
    }, []);
    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Card style={styles.card}>
                <Card.Content>
                    <Text style={styles.header}>Product Detail</Text>
                    {data.thumbnail ? (
                        <Image source={{ uri: data.thumbnail }} style={styles.image} />
                    ) : null}
                    <View style={styles.textBox}>
                        <Text style={styles.title}>Title: {data.title}</Text>
                        <Text>Description: {data.description}</Text>
                        <Text>Price: ${data.price}</Text>
                        <Text style={styles.discount}>Discount: {data.discountPercentage}% off</Text>
                        <Text>Rating: {data.rating}</Text>
                        <Text>Stock: {data.stock}</Text>
                        <Text>Brand: {data.brand}</Text>
                        <Text>Category: {data.category}</Text>
                    </View>
                    <View style={styles.actions}>
                        <Button mode="contained" style={styles.btn} onPress={() => console.log('Delete pressed')}>Delete</Button>
                        <Button mode="contained-tonal" style={styles.btn} onPress={() => console.log('Cancel pressed')}>Cancel</Button>
                    </View>
                </Card.Content>
            </Card>
        </ScrollView>
    );
}
const styles = StyleSheet.create({
    container: { padding: 10 , marginTop: 25 },
    card: {
        borderRadius: 10,
        backgroundColor: 'white',
        elevation: 2,
        overflow: 'hidden',
    },
    header: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 10,
        backgroundColor: '#e0e0e0',
        padding: 6,
    },
    image: {
        width: '100%',
        height: 220,
        borderRadius: 8,
        resizeMode: 'cover',
    },
    textBox: {
        marginTop: 10,
    },
    title: {
        fontWeight: 'bold',
        fontSize: 16,
    },
    discount: {
        color: 'green',
        fontWeight: 'bold',
    },
    actions: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginTop: 10,
    },
    btn: {
        marginLeft: 10,
    },
});