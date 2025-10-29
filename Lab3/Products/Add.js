import React, { useState } from 'react';
import { StyleSheet, ScrollView, Alert } from 'react-native';
import { Card, Button, TextInput} from 'react-native-paper';

export default function Add(){
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const [discountPercentage, setDiscountPercentage] = useState('');
    const [rating, setRating] = useState('');
    const [stock, setStock] = useState('');
    const [brand, setBrand] = useState('');
    const [category, setCategory] = useState('');
    const [thumbnail, setThumbnail] = useState('');
    const [images, setImages] = useState('');

    const handleSubmit = () => {
        fetch('https://dummyjson.com/products/add', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                title: title,
                description: description,
                price: price,
                discountPercentage: discountPercentage,
                rating: rating,
                stock: stock,
                brand: brand,
                category: category,
                thumbnail: thumbnail,
                images: images,
            }),
        })
        .then((response) => response.json())
        .then((data) => {
            Alert.alert('Success', 'Product added successfully');
            console.log("Le Thanh Long");
            console.log(data);
        })
        .catch((error) => {
            Alert.alert('Error', 'Failed to add product');
        });
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Card style={styles.card}>
                <Card.Title title="Add a Product"/>
                <Card.Content>
                <TextInput label="Title" value={title} onChangeText={setTitle} style={styles.input}/>
                <TextInput label="Description" value={description} onChangeText={setDescription} multiple style={styles.input}/>
                <TextInput label="Price" value={price} onChangeText={setPrice} keyboardType='numeric' style={styles.input}/>
                <TextInput label="Discount Percentage" value={discountPercentage} onChangeText={setDiscountPercentage} keyboardType='numeric' style={styles.input} />
                <TextInput label="Rating" value={rating} onChangeText={setRating} keyboardType='numeric' style={styles.input}/>
                <TextInput label="Stock" value={stock} onChangeText={setStock} keyboardType='numeric' style={styles.input}/>
                <TextInput label="Brand" value={brand} onChangeText={setBrand} style={styles.input}/>
                <TextInput label="Category" value={category} onChangeText={setCategory} style={styles.input}/>
                <TextInput label="Thumbnail" value={thumbnail} onChangeText={setThumbnail} style={styles.input}/>
                <TextInput label="Images" value={images} onChangeText={setImages} style={styles.input}/>
                <Button mode="contained" onPress={handleSubmit} style={styles.btn}>
                    Submit
                </Button>
                </Card.Content>
            </Card>
        </ScrollView>
    );
}
const styles = StyleSheet.create({
  container: { padding: 16 },
  card: { padding: 10 },
  input: { marginBottom: 10 },
  btn: { marginTop: 10 },
  result: { marginTop: 10, color: 'green', fontStyle: 'italic' },
});