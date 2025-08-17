import React, { useEffect, useState } from "react";
import { View, FlatList } from "react-native";
import { Appbar, Searchbar, FAB } from "react-native-paper";
import DoctorCard from "../components/DoctorCard";
import { DOCTORS } from "../data/doctors";
import { currentUser, logout } from "../services/storage";
import { theme } from "../theme/theme";

export default function HomeScreen({ navigation }) {
  const [q, setQ] = useState("");
  const [user, setUser] = useState(null);

  useEffect(() => {
    currentUser().then(u => { if (!u) navigation.replace("Login"); setUser(u); });
  }, []);

  const filtered = DOCTORS.filter(d =>
    d.name.toLowerCase().includes(q.toLowerCase()) ||
    d.specialization.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <Appbar.Header>
        <Appbar.Content title="Find Doctors" subtitle={user ? `Hello, ${user.name}` : ""} />
        <Appbar.Action icon="logout" onPress={async () => { await logout(); navigation.replace("Login"); }} />
      </Appbar.Header>

      <View style={{ padding: 16 }}>
        <Searchbar placeholder="Search by name or specialization" value={q} onChangeText={setQ} />
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <DoctorCard doctor={item} onPress={() => navigation.navigate("DoctorDetail", { doctor: item })} />
          )}
          style={{ marginTop: 8 }}
        />
      </View>

      <FAB
        icon="calendar"
        label="My Appointments"
        onPress={() => navigation.navigate("MyAppointments")}
        style={{ position: "absolute", bottom: 24, right: 24 }}
      />
    </View>
  );
}
