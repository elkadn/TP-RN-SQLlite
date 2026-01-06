import React, { useEffect, useState } from "react";
import { View, Text, Button, TextInput } from "react-native";
import {
  initDB,
  getNotes,
  addNote,
  updateNote,
  deleteNote,
} from "./database.js";
import { FlatList } from "react-native/types_generated/index";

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


    <FlatList>
        data={notes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <Text>{item.text}</Text>}
    </FlatList>

      <TextInput
        placeholder="La note à ajouter"
        value={text}
        onChangeText={setText}
      />
      <Text>Liste des notes :</Text>
      {notes.map((note) => (
        <Text key={note.id}>{note.text}</Text>
      ))}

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
