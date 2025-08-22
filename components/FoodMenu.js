
import React from "react";
import { View, Text, Image, StyleSheet, ScrollView } from "react-native";

const foodMenu = [
    {
        category: "Nonvegetarian", items: [
            { name: "Chicken Biryani", price: <Text style={{color:'green'}}>250Rs</Text> },
            {
                name: "Mutton Biryani", price: <Text style={{ color: 'green' }}>300Rs</Text>},
            {
                name: "Egg Biryani", price: <Text style={{ color: 'green' }}>180Rs</Text> },
            {
                name: "Fish Biryani", price: <Text style={{ color: 'green' }}>220Rs</Text> },
            {
                name: "Butter Chicken", price: <Text style={{ color: 'green' }}>240Rs</Text> },
            {
                name: "Prawns Biryani", price: <Text style={{ color: 'green' }}>350Rs</Text> },
            {
                name: "Chettinad Chicken", price: <Text style={{ color: 'green' }}>260Rs</Text> },
            {
                name: "Chicken Lollipop", price: <Text style={{ color: 'green' }}>280Rs</Text> }
        ]
    },
    {
        category: "Vegetarian", items: [
            {
                name: "Veg Meals", price: <Text style={{ color: 'green' }}>150Rs</Text> },
            {
                name: "Veg Biryani", price: <Text style={{ color: 'green' }}>210Rs</Text> },
            {
                name: "Gobi Manchurian", price: <Text style={{ color: 'green' }}>190Rs</Text> },
            {
                name: "Paneer Curry", price: <Text style={{ color: 'green' }}>240Rs</Text> },
            {
                name: "Pulao", price: <Text style={{ color: 'green' }}>200Rs</Text> },
            {
                name: "Khichdi", price: <Text style={{ color: 'green' }}>210Rs</Text> },
            {
                name: "Potato Fry", price: <Text style={{ color: 'green' }}>170Rs</Text> },
            {
                name: "Dal Curry", price: <Text style={{ color: 'green' }}>150Rs</Text> },
            {
                name: "Paneer Tikka", price: <Text style={{ color: 'green' }}>225Rs</Text> },
            {
                name: "Dosa", price: <Text style={{ color: 'green' }}>70Rs</Text>},
            {
                name: "Pav Bhaji", price: <Text style={{ color: 'green' }}>110Rs</Text> },
            {
                name: "Idli Sambar", price: <Text style={{ color: 'green' }}>90Rs</Text> },
            {
                name: "Vada Pav", price: <Text style={{ color: 'green' }}>110Rs</Text> }
        ]
    },
    {
        category: "Fast Food", items: [
            {
                name: "Samosa", price: <Text style={{ color: 'green' }}>80Rs</Text> },
            {
                name: "Mirchi Bajji", price: <Text style={{ color: 'green' }}>75Rs</Text> },
            {
                name: "Donuts", price: <Text style={{ color: 'green' }}>140Rs</Text> },
            {
                name: "Momos", price: <Text style={{ color: 'green' }}>140Rs</Text> },
            {
                name: "Burger", price: <Text style={{ color: 'green' }}>180Rs</Text> },
            {
                name: "Pasta", price: <Text style={{ color: 'green' }}>170Rs</Text> },
            {
                name: "French Fries", price: <Text style={{ color: 'green' }}>120Rs</Text> },
            {
                name: "Sandwich", price: <Text style={{ color: 'green' }}>110Rs</Text> },
            {
                name: "Noodles", price: <Text style={{ color: 'green' }}>210Rs</Text> },
            {
                name: "Chicken Roll", price: <Text style={{ color: 'green' }}>110Rs</Text> }
        ]
    }
];

const FoodMenuScreen = () => {
    return (
        <ScrollView style={styles.container}>
            {/* Title */}
            <Text style={styles.title}>Food Menu</Text>

            {/* Menu Image */}
            <Image
                source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2BT2-NNxMqjTO3rVaW779l4AQiGLwknMXaw&s" }}
                style={styles.menuImage}
            />

            {/* Render Food Categories */}
            {foodMenu.map((category, index) => (
                <View key={index}>
                    <Text style={styles.category}>{category.category}</Text>
                    {category.items.map((food, idx) => (
                        <Text key={idx} style={styles.foodItem}>
                            {food.name} - {food.price}
                        </Text>
                    ))}
                </View>
            ))}
        </ScrollView>
    );
};

// Styles
const styles = StyleSheet.create({
    container: {
        backgroundColor: "#fff",
        height: 1650,
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 10,
    },
    menuImage: {
        width: "100%",
        height: 200,
        resizeMode: "cover",
        borderRadius: 10,
        marginBottom: 15,
    },
    category: {
        fontSize: 28,
        fontWeight: "bold",
        marginTop: 15,
        color: "#d35400",
        marginHorizontal: 30,
        rowGap: 20,
        columnGap: 30,
    },
    foodItem: {
        fontSize: 20,
        marginVertical: 3,
        marginHorizontal: 30,
    },
});

export default FoodMenuScreen;
