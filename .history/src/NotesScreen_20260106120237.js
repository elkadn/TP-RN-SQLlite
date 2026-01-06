import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Button,
  TextInput,
  FlatList,
  TouchableOpacity,
} from "react-native";
import {
  initDB,
  getNotes,
  addNote,
  updateNote,
  deleteNote,
  deleteNotes,
} from "./database.js";

export default function NotesScreen() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");
  const [notesSelectionnees, setNotesSelectionnees] = useState([]);

  useEffect(() => {
    (async () => {
      await initDB();
      const data = await getNotes();
      setNotes(data);
    })();
  }, []);

  return (
    <View style={{ padding: 120 }}>
      <FlatList
        data={notes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => {
              if (notesSelectionnees.includes(item.id)) {
                setNotesSelectionnees(
                  notesSelectionnees.filter((id) => id !== item.id)
                );
              } else {
                // sinon on l'ajoute
                setNotesSelectionnees([...notesSelectionnees, item.id]);
              }
            }}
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
      {/* <Button
        title="Supprimer note selectionné"
        onPress={async () => {
          if (notes[0]) {
            await deleteNote(noteSelectionne);
            setNotes(await getNotes());
          }
        }}
      /> */}

      <Button
        title="Supprimer notes multiples"
        onPress={async () => {
          if (notes[0]) {
            await deleteNotes(notesSelectionnees); // <-- passe le tableau d'IDs
            setNotes(await getNotes());
            setNotesSelectionnees([]);
          }
        }}
      />
    </View>
  );
}
