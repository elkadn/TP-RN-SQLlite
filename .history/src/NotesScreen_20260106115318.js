import React, { useEffect, useState } from "react";
import { View, Text, Button, TextInput, FlatList } from "react-native";
import {
  initDB,
  getNotes,
  addNote,
  updateNote,
  deleteNote,
} from "./database.js";

export default function NotesScreen() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    (async () => {
      await initDB();
      const data = await getNotes();
      setNotes(data);
    })();
  }, []);

  return (
    <View style={{ padding: 20 }}>
      <FlatList
        data={notes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <Text>{item.text}</Text>}
      />

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => {
              // Action quand tu cliques sur la note
              Alert.alert(
                "Note cliquée",
                item.text,
                [
                  { text: "Modifier", onPress: () => handleUpdate(item.id) },
                  { text: "Supprimer", onPress: () => handleDelete(item.id) },
                  { text: "Annuler", style: "cancel" },
                ],
                { cancelable: true }
              );
            }}
            style={{ padding: 10, borderBottomWidth: 1, borderColor: "#ccc" }}
          >
            <Text>{item.text}</Text>
          </TouchableOpacity>
        )}
      />

      <TextInput
        placeholder="La note à ajouter"
        value={text}
        onChangeText={setText}
      />

      {/* Exemples d'utilisation */}
      <Button
        title="Ajouter une note"
        onPress={async () => {
          await addNote(text);
          setNotes(await getNotes());
          setText("");
        }}
      />
      <Button
        title="Modifier première note"
        onPress={async () => {
          if (notes[0]) {
            await updateNote(notes[0].id, "Note modifiée");
            setNotes(await getNotes());
          }
        }}
      />
      <Button
        title="Supprimer première note"
        onPress={async () => {
          if (notes[0]) {
            await deleteNote(notes[0].id);
            setNotes(await getNotes());
          }
        }}
      />
    </View>
  );
}
