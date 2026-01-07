import React, { useEffect, useState } from 'react';
import { StyleSheet, View, FlatList, RefreshControl } from 'react-native';
import { FAB, Appbar, Searchbar, useTheme, Text } from 'react-native-paper';
import { useLinkStore } from '../stores/useLinkStore';
import LinkCard from '../components/LinkCard';
import AddLinkDialog from '../components/AddLinkDialog';
import { useShareIntent } from 'expo-share-intent';

const HomeScreen: React.FC = () => {
    const theme = useTheme();
    const { links, isLoading, fetchLinks, deleteLink, addLink } = useLinkStore();
    const [searchQuery, setSearchQuery] = useState('');
    const [isAddDialogVisible, setIsAddDialogVisible] = useState(false);
    const { hasShareIntent, shareIntent, resetShareIntent, error: shareError } = useShareIntent();

    useEffect(() => {
        fetchLinks();
    }, []);

    useEffect(() => {
        if (hasShareIntent && shareIntent.type === 'text' && shareIntent.value) {
            const url = shareIntent.value.match(/https?:\/\/[^\s]+/)?.[0];
            if (url) {
                addLink(url, ['Shared']);
                resetShareIntent();
            }
        }
    }, [hasShareIntent, shareIntent]);

    const filteredLinks = links.filter(link =>
        link.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        link.url.toLowerCase().includes(searchQuery.toLowerCase()) ||
        link.tags.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <Appbar.Header elevated>
                <Appbar.Content title="Linker" titleStyle={styles.title} />
            </Appbar.Header>

            <View style={styles.searchContainer}>
                <Searchbar
                    placeholder="Search links..."
                    onChangeText={setSearchQuery}
                    value={searchQuery}
                    style={styles.searchBar}
                    elevation={1}
                />
            </View>

            <FlatList
                data={filteredLinks}
                keyExtractor={(item) => item.id?.toString() || item.url}
                renderItem={({ item }) => (
                    <LinkCard link={item} onDelete={() => item.id && deleteLink(item.id)} />
                )}
                contentContainerStyle={styles.listContent}
                refreshControl={
                    <RefreshControl refreshing={isLoading} onRefresh={fetchLinks} />
                }
                ListEmptyComponent={
                    !isLoading ? (
                        <View style={styles.emptyContainer}>
                            <Text variant="bodyLarge" style={styles.emptyText}>
                                No links saved yet. Tap + to add one!
                            </Text>
                        </View>
                    ) : null
                }
            />

            <FAB
                icon="plus"
                style={[styles.fab, { backgroundColor: theme.colors.primary }]}
                color="white"
                onPress={() => setIsAddDialogVisible(true)}
            />

            <AddLinkDialog
                visible={isAddDialogVisible}
                onDismiss={() => setIsAddDialogVisible(false)}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    title: {
        fontWeight: 'bold',
        fontSize: 24,
    },
    searchContainer: {
        padding: 16,
    },
    searchBar: {
        borderRadius: 12,
    },
    listContent: {
        padding: 16,
        paddingBottom: 80,
    },
    fab: {
        position: 'absolute',
        margin: 16,
        right: 0,
        bottom: 0,
        borderRadius: 16,
    },
    emptyContainer: {
        marginTop: 100,
        alignItems: 'center',
        justifyContent: 'center',
    },
    emptyText: {
        opacity: 0.5,
    },
});

export default HomeScreen;
