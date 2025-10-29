/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import React, { useState } from 'react';
import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View, ScrollView } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import Products from './Products/Products';
import Add from './Products/Add';
import ProductSearch from './Products/Product_Search';
import ProductDetail from './Products/Product_Detail';
import { BottomNavigation } from 'react-native-paper';

export default function App() {
  const [index, setIndex] = useState(0);
  const [routes] = useState([
    { key: 'ProductList', title: 'Products', focusedIcon: 'shopping-outline' },
    { key: 'ProductAdd', title: 'Add', focusedIcon: 'plus-box-outline' },
    { key: 'ProductSearch', title: 'Search', focusedIcon: 'magnify' },
    { key: 'ProductDetail', title: 'Detail', focusedIcon: 'file-document-outline' },
  ]);

  const renderScene = BottomNavigation.SceneMap({
    ProductList: Products,
    ProductAdd: Add,
    ProductSearch: ProductSearch,
    ProductDetail: ProductDetail,
  });
  return (
    <SafeAreaProvider>
      <BottomNavigation navigationState={{ index, routes }} onIndexChange={setIndex} renderScene={renderScene} />
    </SafeAreaProvider>
  );
}

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
// });