import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { Appbar, List, Text, Button } from "react-native-paper";
import { getAppointmentsByUser, currentUser, cancelAppointment } from "../services/storage";
import { DOCTORS } from "../data/doctors";
import { theme } from "../theme/theme";

export default function MyAppointmentsScreen({ navigation }) {
  const [items, setItems] = useState([]);
  const [user, setUser] = useState(null);

  async function load() {
    const u = await currentUser();
    setUser(u);
    if (u) {
      const list = await getAppointmentsByUser(u.id);
      setItems(list);
    }
  }

  useEffect(() => { load(); }, []);

  const doctorById = (id) => DOCTORS.find(d => d.id === id);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="My Appointments" />
      </Appbar.Header>

      <View style={{ padding: 8 }}>
        {items.length === 0 ? (
          <View style={{ flex: 1, alignItems: "center", justifyContent: "center", marginTop: 32 }}>
            <Text>No appointments yet.</Text>
          </View>
        ) : (
          items.map(item => {
            const d = doctorById(item.doctorId);
            return (
              <List.Item
                key={item.id}
                title={`${d?.name || "Doctor"} • ${item.dateISO} • ${item.time}`}
                description={`${d?.specialization} • ${d?.hospital} • Status: ${item.status}`}
                left={props => <List.Icon {...props} icon="calendar" />}
                right={() => item.status === "Booked" ? (
                  <Button mode="contained-tonal" onPress={async () => { await cancelAppointment(item.id); load(); }}>
                    Cancel
                  </Button>
                ) : null}
                style={{ backgroundColor: "#fff", marginHorizontal: 8, marginVertical: 4, borderRadius: 12 }}
              />
            );
          })
        )}
      </View>
    </View>
  );
}
