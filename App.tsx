import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { ProductProvider } from './src/context/ProductContext';
import StackRoutes from './src/routes/stack';

export default function App() {
  return (
    <ProductProvider>
      <NavigationContainer>
        <StatusBar style="auto" />
        <StackRoutes />
      </NavigationContainer>
    </ProductProvider>
  );
}
