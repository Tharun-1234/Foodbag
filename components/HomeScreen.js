
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native'; // Import useNavigation

const FoodMenuScreen = () => {
    const navigation = useNavigation(); // Initialize navigation

    return (
        <View style={styles.container}>
            <Image
                source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrjrXnLvJ2VkA85Q0EX5MRRIV1jhfnITpryg&s' }}
                style={styles.foodImage1}
            />
            <TouchableOpacity style={styles.menuButton}>
                <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('FoodMenu')}>
                    <Text style={styles.menuButtonText}>Food Menu</Text>
                </TouchableOpacity>
            </TouchableOpacity>

            <Text style={styles.chooseFoodText}>Choose your food</Text>

            <ScrollView style={styles.scrollView}>
                <TouchableOpacity style={styles.foodItem}>

                    <Image
                        source={{ uri: 'https://lh5.googleusercontent.com/proxy/CtIUc9EJcksFZ6ZlhRL5h8Wri5Ne_puFjs_1-SSVvDGQQG4EGOr_oEHGc3wpYg9GvRT-t5Vt5r_Fd9PFS_4jOazu9f0inpAjFNSrN0vYPBZn_ZfMnA' }}
                        style={styles.foodImage}
                    />

                    <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Nonvegetarian')}>
                        <Text style={styles.foodText}>Non-Vegetarian</Text>
                    </TouchableOpacity>
                </TouchableOpacity>

                <TouchableOpacity style={styles.foodItem}>
                    <Image
                        source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdF7csfxxzfeOEuTqG-aW3jHUrQB4uSqMuKw&s' }}
                        style={styles.foodImage}
                    />
                    <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Vegetarian')}>
                        <Text style={styles.foodText}>Vegetarian</Text>
                    </TouchableOpacity>
                </TouchableOpacity>

                <TouchableOpacity style={styles.foodItem}>
                    <Image
                        source={{ uri: 'https://static.vecteezy.com/system/resources/thumbnails/049/991/002/small/a-variety-of-fast-food-and-junk-food-items-displayed-together-on-a-clean-white-background-the-assortment-includes-a-juicy-cheeseburger-with-melted-cheese-and-fresh-toppings-free-photo.JPG' }}
                        style={styles.foodImage}
                    />
                    <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('FastFood')}>
                        <Text style={styles.foodText}>Fast Food</Text>
                    </TouchableOpacity>
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
        width: 370,
        height: 800,
    },
    menuButton: {
        backgroundColor: 'brown',
        padding: 4,
        borderRadius: 4,
        alignItems: 'center',
        marginBottom: 20,
        width: 110,
        height: 30,
        marginHorizontal: 210,
        marginVertical: 30,
    },
    menuButtonText: {
        color: '#fff',
        fontSize: 15,
    },
    chooseFoodText: {
        fontSize: 20,
        marginBottom: 15,
    },
    scrollView: {
        marginBottom: 10,
    },
    foodItem: {
        backgroundColor: 'lightblue',
        borderRadius: 10,
        marginVertical: 10,
        overflow: 'hidden',
        alignItems: 'center',
    },
    foodImage: {
        width: "100%",
        height: 185,
    },
    foodImage1: {
        width: 160,
        height: 120,
        marginHorizontal: 70,
    },
    foodText: {
        fontSize: 18,
        padding: 10,
    },
});

export default FoodMenuScreen;
