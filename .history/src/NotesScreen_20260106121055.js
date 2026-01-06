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

  // Ajout de deux variables d'état : une pour le texte de la nouvelle note, une pour les notes sélectionnées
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
      {/* J'ai utilisé FlatList pour afficher les notes */}
      <FlatList
        data={notes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          // TouchableOpacity pour contrôler les cliques sur les notes
          <TouchableOpacity
            onPress={() => {
              setNotesSelectionnees([...notesSelectionnees, item.id]);
            }}
          >
            {/* Affichage des notes */}
            <Text>{item.text}</Text>
          </TouchableOpacity>
        )}
      />

        {/* Input pour ajouter une note */}
      <TextInput
        placeholder="La note à ajouter"
        value={text}
        onChangeText={setText}
      />

      {/* Ce bouton ajoute la valeur de la variable text */}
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

      {/* Ce bouton supprime la première note, je l'ai laissé */}
      <Button
        title="Supprimer première note"
        onPress={async () => {
          if (notes[0]) {
            await deleteNote(notes[0].id);
            setNotes(await getNotes());
          }
        }}
      />

      {/* U nouveau bouton pour supprimer les notes multiples en prenant les ids depuis notesSelectionnees*/}
      <Button
        title="Supprimer notes sélectionnées"
        onPress={async () => {
          if (notesSelectionnees.length > 0) {
            await deleteNotes(notesSelectionnees);
            setNotes(await getNotes());
            setNotesSelectionnees([]);
          }
        }}
      />
    </View>
  );
}
