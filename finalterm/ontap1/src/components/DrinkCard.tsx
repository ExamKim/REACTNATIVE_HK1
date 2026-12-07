
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import React from 'react';
import { Drink } from '../types/Types';

export type DrinkCardProps = {
    drink: Drink;
    layout: "row" | "tile";
    onSelect: (id: string) => void;
};

export const formarPrice = (price: number): string =>
    `${price.toLocaleString('vi-VN')}đ`;

function DrinkCard({ drink, layout = "row", onSelect }: DrinkCardProps) {
    const rating = `⭐${drink.rating.toFixed(1)}`;
    const status = drink.isAvailable ? '✅' : '❌';
    const isTile = layout === "tile";

    return (
        <View style={isTile ? styles.cardTile : styles.cardRow}>
            <TouchableOpacity
                style={isTile ? styles.touchableTile : styles.touchableRow}
                activeOpacity={0.75}
                onPress={() => onSelect(drink.id)}
            >
                <View style={isTile ? styles.imageContainerTile : styles.imageContainerRow}>
                    <Image
                        source={{ uri: drink.image }}
                        style={isTile ? styles.imageTile : styles.image}
                        resizeMode="cover"
                    />
                   {isTile&& <Text style={styles.ratingOnImage}>{rating}</Text>}
                </View>

                <View style={styles.content}>
                    <Text style={styles.name}>{drink.name}</Text>
                    <Text style={styles.category}>{drink.category}</Text>
                    <Text style={styles.price}>{formarPrice(drink.price)}</Text>
                    
                    <View style={styles.meta}>
                        <Text style={styles.metaText}>{status}</Text>
                        {!isTile&& <Text style={styles.metaText}>{rating}</Text>}

                    </View>
                </View>
            </TouchableOpacity>
        </View>
    );
}

export default React.memo(DrinkCard);

const styles = StyleSheet.create({
    ratingOnImage:{
        position:'absolute',
        color:'white',
        top:8,
        right:8,
        // backgroundColor: 'rgba(0, 0, 0, 0.6)',
    },
    cardRow: {
        width: '100%',
        marginBottom: 12,
    },
    cardTile: {
        flex: 1,
        maxWidth: '48%',
        marginBottom: 12,
    },
    touchableRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 10,
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.12,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
    },
    touchableTile: {
        backgroundColor: '#fff',
        borderRadius: 12,
        overflow: 'hidden',
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.12,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
    },
    imageContainerRow: {
        marginRight: 12,
    },
    imageContainerTile: {
        position:'relative'
    },
    image: {
        width: 72,
        height: 72,
        borderRadius: 8,
    },
    imageTile: {
        aspectRatio:1,
        width: '100%',
        height: 150,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
    },
    name: {
        fontSize: 16,
        fontWeight: '700',
        color: '#111827',
    },
    category: {
        marginTop: 4,
        color: '#6b7280',
    },
    price: {
        marginTop: 6,
        color: '#1d4ed8',
        fontWeight: '700',
    },
    meta: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 6,
    },
    metaText: {
        fontSize: 13,
    },
});
