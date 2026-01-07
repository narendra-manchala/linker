import React, { useState, useEffect } from 'react';
import { StyleSheet, View, KeyboardAvoidingView, Platform } from 'react-native';
import { Portal, Dialog, TextInput, Button, Chip, Text, useTheme } from 'react-native-paper';
import * as Clipboard from 'expo-clipboard';
import { useLinkStore } from '../stores/useLinkStore';

interface AddLinkDialogProps {
    visible: boolean;
    onDismiss: () => void;
}

const AddLinkDialog: React.FC<AddLinkDialogProps> = ({ visible, onDismiss }) => {
    const theme = useTheme();
    const { addLink, isLoading } = useLinkStore();
    const [url, setUrl] = useState('');
    const [tagInput, setTagInput] = useState('');
    const [tags, setTags] = useState<string[]>([]);

    useEffect(() => {
        if (visible) {
            checkClipboard();
        }
    }, [visible]);

    const checkClipboard = async () => {
        const content = await Clipboard.getStringAsync();
        if (content.startsWith('http')) {
            setUrl(content);
        }
    };

    const handleAddTag = () => {
        if (tagInput.trim() && !tags.includes(tagInput.trim())) {
            setTags([...tags, tagInput.trim()]);
            setTagInput('');
        }
    };

    const removeTag = (tagToRemove: string) => {
        setTags(tags.filter(t => t !== tagToRemove));
    };

    const handleSave = async () => {
        if (url.trim()) {
            await addLink(url.trim(), tags);
            setUrl('');
            setTags([]);
            onDismiss();
        }
    };

    return (
        <Portal>
            <Dialog visible={visible} onDismiss={onDismiss} style={styles.dialog}>
                <Dialog.Title>Save New Link</Dialog.Title>
                <Dialog.Content>
                    <TextInput
                        label="URL"
                        value={url}
                        onChangeText={setUrl}
                        mode="outlined"
                        placeholder="https://example.com"
                        style={styles.input}
                        autoFocus
                        autoCapitalize="none"
                    />

                    <View style={styles.tagSection}>
                        <TextInput
                            label="Add Tag"
                            value={tagInput}
                            onChangeText={setTagInput}
                            mode="outlined"
                            placeholder="Type and press add"
                            style={[styles.input, { flex: 1 }]}
                            right={<TextInput.Icon icon="plus" onPress={handleAddTag} />}
                            onSubmitEditing={handleAddTag}
                        />
                    </View>

                    <View style={styles.tagsList}>
                        {tags.map((tag) => (
                            <Chip
                                key={tag}
                                onClose={() => removeTag(tag)}
                                style={styles.tag}
                            >
                                {tag}
                            </Chip>
                        ))}
                    </View>
                </Dialog.Content>
                <Dialog.Actions>
                    <Button onPress={onDismiss}>Cancel</Button>
                    <Button
                        mode="contained"
                        onPress={handleSave}
                        loading={isLoading}
                        disabled={!url || isLoading}
                    >
                        Save
                    </Button>
                </Dialog.Actions>
            </Dialog>
        </Portal>
    );
};

const styles = StyleSheet.create({
    dialog: {
        borderRadius: 20,
    },
    input: {
        marginBottom: 12,
    },
    tagSection: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
    },
    tagsList: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: 8,
    },
    tag: {
        margin: 4,
    },
});

export default AddLinkDialog;
