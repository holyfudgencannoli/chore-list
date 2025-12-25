import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { useCallback, useEffect } from 'react';
import * as Form from './custom/react-native-forms/src'
import { SQLiteProvider } from 'expo-sqlite';
import { migrateDbIfNeeded } from './src/db/migrations';


export default function App() {  
	const handleInit = async (db) => {
    console.log("Initializing...")
		try {
			await migrateDbIfNeeded(db);
			console.log("✅ Migration complete!");
		} catch (err) {
			console.error("❌ Migration failed:", err);
		} 
  }

  useEffect(() => {
    console.log('Screen was focused');

    return () => {
      console.log('Screen was unfocused');
    };
  }, [])


  return (
    <SQLiteProvider databaseName="chore_list.db" onInit={handleInit}>
      <View style={styles.container}>
        <View style={{ alignItems: 'center', backgroundColor: '#0003', height: "50%", width: "90%", margin: 8 }}>
          <Text>CHORE LIST</Text>
        </View>
        <View style={{ alignItems: 'center', backgroundColor: '#0003' }}>
          <Form.Control label='chore'>
            <Form.Input 
              style={{ width: 200 }}

            />
          </Form.Control>
          <Form.Control label='notes'>
            <Form.Input 
              style={{ width: 200 }}
              multiline={true}
              numberOfLines={3}
            />
          </Form.Control>
          <StatusBar style="auto" />
        </View>
      </View>
    </SQLiteProvider> 
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
