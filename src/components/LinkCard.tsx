import React from 'react';
import { StyleSheet, View, Image, TouchableOpacity, Share } from 'react-native';
import { Card, Text, IconButton, Chip, useTheme } from 'react-native-paper';
import * as WebBrowser from 'expo-web-browser';
import { Link } from '../services/dbService';

interface LinkCardProps {
    link: Link;
    onDelete: () => void;
}

const LinkCard: React.FC<LinkCardProps> = ({ link, onDelete }) => {
    const theme = useTheme();
    const tags = JSON.parse(link.tags || '[]') as string[];

    const handleOpen = () => {
        WebBrowser.openBrowserAsync(link.url);
    };

    const handleShare = () => {
        Share.share({
            message: `${link.title}\n${link.url}`,
            url: link.url,
        });
    };

    const formattedDate = new Date(link.date_added).toLocaleDateString();

    return (
        <Card style={styles.card} onPress={handleOpen} mode="elevated">
            {link.image_url ? (
                <Card.Cover source={{ uri: link.image_url }} style={styles.cover} />
            ) : null}
            <Card.Content style={styles.content}>
                <View style={styles.header}>
                    <Text variant="titleMedium" numberOfLines={2} style={styles.title}>
                        {link.title || link.url}
                    </Text>
                    <View style={styles.actions}>
                        <IconButton icon="share-variant" size={20} onPress={handleShare} />
                        <IconButton icon="delete-outline" size={20} iconColor={theme.colors.error} onPress={onDelete} />
                    </View>
                </View>

                {link.description ? (
                    <Text variant="bodySmall" numberOfLines={2} style={styles.description}>
                        {link.description}
                    </Text>
                ) : null}

                <Text variant="labelSmall" style={styles.url} numberOfLines={1}>
                    {link.url}
                </Text>

                <View style={styles.footer}>
                    <View style={styles.tagsContainer}>
                        {tags.map((tag, index) => (
                            <Chip key={index} style={styles.tag} textStyle={styles.tagText}>
                                {tag}
                            </Chip>
                        ))}
                    </View>
                    <Text variant="labelSmall" style={styles.date}>
                        {formattedDate}
                    </Text>
                </View>
            </Card.Content>
        </Card>
    );
};

const styles = StyleSheet.create({
    card: {
        marginBottom: 16,
        borderRadius: 16,
        overflow: 'hidden',
    },
    cover: {
        height: 150,
    },
    content: {
        paddingVertical: 12,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    title: {
        flex: 1,
        fontWeight: '600',
        marginRight: 8,
    },
    actions: {
        flexDirection: 'row',
        marginTop: -8,
    },
    description: {
        marginTop: 4,
        opacity: 0.7,
    },
    url: {
        marginTop: 4,
        opacity: 0.5,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 12,
    },
    tagsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        flex: 1,
    },
    tag: {
        marginRight: 4,
        height: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    tagText: {
        fontSize: 10,
        lineHeight: 12,
    },
    date: {
        opacity: 0.5,
        marginLeft: 8,
    },
});

export default LinkCard;
