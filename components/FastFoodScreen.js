import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, Image, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';

const foodItems = [
    { id: '1', name: 'Samosa', rating: 4.4, image: { uri: 'https://www.pavaniskitchen.com/wp-content/uploads/2021/02/chbiryani.jpg' }, screen: "FastFoodScreen1" },
    { id: '2', name: 'Mirchi Bajji', rating: 4.1, image: { uri: 'https://www.cubesnjuliennes.com/wp-content/uploads/2021/03/Best-Mutton-Biryani-Recipe.jpg' }, screen: 'FastFoodScreen2' },
    { id: '3', name: 'Donuts', rating: 4.5, image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYVnmQAi1QDhp7Ah9KeJfxW7jTLUdcMyl-xA&s' }, screen: 'FastFoodScreen3' },
    { id: '4', name: 'Momos', rating: 4.4, image: { uri: 'https://www.thespruceeats.com/thmb/UnVh_-znw7ikMUciZIx5sNqBtTU=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/steamed-momos-wontons-1957616-hero-01-1c59e22bad0347daa8f0dfe12894bc3c.jpg' }, screen: 'FastFoodScreen4' },
    { id: '5', name: 'Burger', rating: 4.7, image: { uri: 'https://munchboxpattaya.com/cdn/shop/files/Leonardo_Phoenix_A_juicy_mouthwatering_smash_burger_freshly_co_2_5e78c803-8c01-4a9a-9a07-ea1fd199b441_620x.jpg?v=1730815661' }, screen: 'FastFoodScreen5' },
    { id: '6', name: 'Pasta', rating: 4.7, image: { uri: 'https://www.spicebangla.com/wp-content/uploads/2024/08/Spicy-Pasta-recipe-optimised-scaled.webp' }, screen: 'FastFoodScreen6' },
    { id: '7', name: 'French Fries', rating: 4.5, image: { uri: 'https://thissillygirlskitchen.com/wp-content/uploads/2020/02/homemade-french-fries-8-1.jpg' }, screen: 'FastFoodScreen7' },
    { id: '8', name: 'Sandwich', rating: 4.2, image: { uri: 'https://www.watermelon.org/wp-content/uploads/2023/02/Sandwich_2023.jpg' }, screen: 'FastFoodScreen8' },
    { id: '9', name: 'Noodles', rating: 4.1, image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVPvcZIxeA9bZukK18CymY32OqFUTVbkKXgQ&s' }, screen: 'FastFoodScreen9' },
    { id: '10', name: 'Chicken Roll', rating: 4.1, image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSDYT68s04vYAzXDKJcStnzHrY4zGZqgq_sA&s' }, screen: 'FastFoodScreen10' },
];

export default function HomePage({ navigation }) {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredData = foodItems.filter(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.headerContainer}>
                <View style={styles.textContainer}>
                    <Text style={styles.header}>Order Your</Text>
                    <Text style={styles.boldHeader}>Tasty Food Items</Text>
                    <Text style={styles.subHeader}>[ Delicious food are so tasty !!! ]</Text>
                </View>
                <Image
                    source={{ uri: 'https://cdn-icons-png.flaticon.com/512/1046/1046751.png' }}
                    style={styles.headerImage}
                />
            </View>

            <TextInput
                style={styles.searchBar}
                placeholder="Search for food..."
                value={searchTerm}
                onChangeText={setSearchTerm}
            />

            <ScrollView contentContainerStyle={styles.gridContainer}>
                {filteredData.length > 0 ? (
                    filteredData.map((item) => (
                        <TouchableOpacity
                            key={item.id}
                            style={styles.card}
                            onPress={() => navigation.navigate(item.screen)}
                        >
                            <Image source={item.image} style={styles.image} />
                            <Text style={styles.foodName}>{item.name}</Text>
                        </TouchableOpacity>
                    ))
                ) : (
                    <Text style={styles.noResults}>No items found</Text>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFE4E1',
        padding: 20,
        justifyContent: 'center',
    },
    headerContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingBottom: 10,
    },
    textContainer: {
        flexDirection: 'column',
    },
    header: {
        fontSize: 22,
        fontWeight: 'normal',
        color: 'green',
        marginHorizontal: 5,
    },
    boldHeader: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'green',
        marginHorizontal: 5,
    },
    subHeader: {
        fontSize: 14,
        color: '#B22222',
        marginHorizontal: 5,
    },
    headerImage: {
        width: 60,
        height: 60,
        resizeMode: 'stretch',// Moves the image to the right
        marginRight: 30,    // Adds space from the right

    },
    searchBar: {
        borderWidth: 1,
        borderRadius: 15,
        padding: 10,
        marginBottom: 20,
        backgroundColor: '#FFFFFF',
        width: 320,

    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    card: {
        width: '45%',
        backgroundColor: 'rgba(252, 241, 253, 0.82)',
        borderRadius: 10,
        padding: 12,
        marginBottom: 18,
        alignItems: 'center',
        elevation: 3,


    },
    image: {
        width: 145,
        height: 120,
        borderRadius: 5,
        alignItems: 'center',

    },
    foodName: {
        fontSize: 16,
        fontWeight: 'bold',
        marginTop: 5,

    },
    noResults: {
        textAlign: 'center',
        fontSize: 18,
        color: 'red',
        marginTop: 20,
    },
});
