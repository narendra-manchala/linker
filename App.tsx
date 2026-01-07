import React, { useEffect } from 'react';
import { PaperProvider } from 'react-native-paper';
import { theme } from './src/theme/theme';
import { dbService } from './src/services/dbService';
import HomeScreen from './src/screens/HomeScreen';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function App() {
    useEffect(() => {
        const initDB = async () => {
            try {
                await dbService.init();
                console.log('Database initialized');
            } catch (err) {
                console.error('DB Init Error', err);
            }
        };
        initDB();
    }, []);

    return (
        <SafeAreaProvider>
            <PaperProvider theme={theme}>
                <HomeScreen />
            </PaperProvider>
        </SafeAreaProvider>
    );
}
