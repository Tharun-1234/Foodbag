
import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, Image, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';

const foodItems = [
    { id: '1', name: 'Chicken Biryani', rating: 4.7, image: { uri: 'https://www.pavaniskitchen.com/wp-content/uploads/2021/02/chbiryani.jpg' }, screen: "NonvegScreen1" },
    { id: '2', name: 'Mutton Biryani', rating: 4.1, image: { uri: 'https://www.cubesnjuliennes.com/wp-content/uploads/2021/03/Best-Mutton-Biryani-Recipe.jpg' }, screen: 'NonvegScreen2' },
    { id: '3', name: 'Egg Biryani', rating: 4.3, image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgcVbkj0kqkqRqaWxhZHiHsFP14MO5_LR9Og&s' }, screen: 'NonvegScreen3' },
    { id: '4', name: 'Fish Biryani', rating: 4.2, image: { uri: 'https://i.ytimg.com/vi/kEsTKMM7TyY/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDoyA_Bw9Fp_G5o0hL50LnV2XbojQ' }, screen: 'NonvegScreen4' },
    { id: '5', name: 'Butter Chicken', rating: 4.2, image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSegneEIjn7BXdB19uN6O6G3V030wDdHJC1Sw&s' }, screen: 'NonvegScreen5' },
    { id: '6', name: 'Prawns Biryani', rating: 4.2, image: { uri: 'https://www.kannammacooks.com/wp-content/uploads/prawn-biryani-eral-biriyani-recipe-1.jpg' }, screen: 'NonvegScreen6' },
    { id: '7', name: 'Chettinad Chicken', rating: 4.2, image: { uri: 'https://www.whiskaffair.com/wp-content/uploads/2020/09/Chicken-Chettinad-Curry-2-3.jpg' }, screen: 'NonvegScreen7' },
    { id: '8', name: 'Chicken Lollipop', rating: 4.2, image: { uri: 'https://cdn.prod.website-files.com/654369dcffba1c0eb478187e/676467ea7415e6e5715affd9_IMG_2965.jpeg' }, screen: 'NonvegScreen8' },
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
