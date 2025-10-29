import React, { useEffect, useState } from 'react';
import { View, FlatList, Image, StyleSheet } from 'react-native';
import { Card, Button, Text } from 'react-native-paper';

export default function Products() {
    const [products, setProducts] = useState([]);
    const filePath = 'https://dummyjson.com/products';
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
                console.log(d.products);
                setProducts(d.products);
            })
            .catch((error) => {
                console.error("Error fetching data:", error);
            })
    }, []);
    return (
        <View style={styles.container}>
            <Text style={styles.header}>Product list</Text>
            <FlatList data={products} keyExtractor={(item) => item.id.toString()} renderItem={({ item }) => (
                <Card style = {styles.card}>
                    <View style={styles.row}>
                        <Image source={{uri : item.thumbnail}} style={styles.img} />
                        <View style={styles.info}>
                            <Text style={styles.title}>Title: {item.title}</Text>
                            <Text numberOfLines={2}>Description: {item.description}</Text>
                            <Text>Price: ${item.price}</Text>
                            <Text style={styles.discount}>Discount: {item.discountPercentage}% off</Text>
                            <Text>Rating: {item.rating}</Text>
                            <Text>Stock: {item.stock}</Text>
                            <Text>Brand: {item.brand}</Text>
                            <Text>Category: {item.category}</Text>
                            <View style={styles.btnRow}>
                                <Button mode="contained" style={styles.btn} onPress={() => {}}>Detail</Button>
                                <Button mode="outlined" style={styles.btn} onPress={() => {}}>Add</Button>
                                <Button mode="contained-tonal" style={styles.btn} onPress={() => {}}>Delete</Button>
                            </View>
                        </View>
                    </View>
                </Card>
            )}/>
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 8,
    backgroundColor: '#f8f8f8',
    marginTop: 25,
  },
  header: {
    fontSize: 30,
    fontWeight: '700',
    marginBottom: 10,
  },
  card: {
    marginBottom: 12,
    padding: 10,
    backgroundColor: 'white',
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
  },
  img: {
    width: 90,
    height: 90,
    borderRadius: 8,
    marginRight: 10,
    alignSelf: 'center',
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  discount: {
    color: 'green',
    fontWeight: '600',
  },
  btnRow: {
    flexDirection: 'row',
    marginTop: 6,
  },
  btn: {
    marginRight: 5,
  },
});