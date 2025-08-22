
import React, { useState } from 'react';
import { View, Text, TextInput, Image, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';

const foodItems = [
    { id: '1', name: 'Veg Meals', rating: 4.2, image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdF7csfxxzfeOEuTqG-aW3jHUrQB4uSqMuKw&s' }, screen: "VegScreen1" },
    { id: '2', name: 'Veg Biryani', rating: 4.4, image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtDiMiok2ektyhL9ZFNhPX3psPNJKIaVY3Ng&s' }, screen: 'VegScreen2' },
    { id: '3', name: 'Gobi Manchurian', rating: 4.3, image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTA_gGsJIIA3s5JtT7oNVtaTsfsuBnDUlZ4fw&s' }, screen: 'VegScreen3' },
    { id: '4', name: 'Paneer Curry', rating: 4.6, image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0o9EKmZ4jVpIE1VKz3dhbPvi6TlxxSJsiOA&s' }, screen: 'VegScreen4' },
    { id: '5', name: 'Pulao', rating: 4.0, image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTujTmKbpMyyZp2zTYsWvajsO0nFNxCnuRznQ&s' }, screen: 'VegScreen5' },
    { id: '6', name: 'Khichdi ', rating: 4.2, image: { uri: 'https://foodtrails25.com/wp-content/uploads/2019/04/Yellow-Moong-Dal-Khichdi-Recipe.jpg' }, screen: 'VegScreen6' },
    { id: '7', name: 'Potato Fry', rating: 4.1, image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJpkaSz7LpUwCjW2O1WVxZGSzyA0zChK6YVQ&s' }, screen: 'VegScreen7' },
    { id: '8', name: 'Dal Curry', rating: 4.3, image: { uri: 'https://tikkastotapas.com/wp-content/uploads/2021/08/IMG_9208-2.jpg' }, screen: 'VegScreen8' },
    { id: '9', name: 'Paneer Tikka', rating: 4.3, image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaPu3edeqXdrKGacHTt7WNtULrNfmWgF3eIQ&s' }, screen: 'VegScreen9' },
    { id: '10', name: 'Dosa', rating: 4.3, image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRx-glTW9VpM8O7nW1los6X5F9VkIOaj07rgw&s' }, screen: 'VegScreen10' },
    { id: '11', name: 'Pav Bhaji', rating: 4.3, image: { uri: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/11/pav-bhaji.jpg' }, screen: 'VegScreen11' },
    { id: '12', name: 'Idli Sambar', rating: 4.3, image: { uri: 'https://cookingfromheart.com/wp-content/uploads/2019/02/Ghee-Sambar-Idli-1-500x375.jpg' }, screen: 'VegScreen12' },
    { id: '13', name: 'Vada Pav', rating: 4.3, image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRT6zKdgQL1LvlcL0CbVQr5j20IrGC6sOUt0Q&s' }, screen: 'VegScreen13' },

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
                    filteredData.map((item, index) => (  // Pass index inside map()
                        <TouchableOpacity
                            key={item.id ? String(item.id) : `fallback-key-${index}`} // Ensure unique keys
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
