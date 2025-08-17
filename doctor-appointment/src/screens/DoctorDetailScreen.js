import React from "react";
import { View, Image } from "react-native";
import { Appbar, Card, Text, Chip, Button } from "react-native-paper";
import { theme } from "../theme/theme";

export default function DoctorDetailScreen({ route, navigation }) {
  const { doctor } = route.params;

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="Doctor Details" />
      </Appbar.Header>

      <View style={{ padding: 16 }}>
        <Card style={{ borderRadius: theme.round }}>
          <Card.Cover source={doctor.image} />
          <Card.Content>
            <Text variant="titleLarge" style={{ marginTop: 8 }}>{doctor.name}</Text>
            <Text>{doctor.specialization} • {doctor.experienceYears} yrs</Text>
            <Text style={{ marginTop: 6 }}>{doctor.hospital}</Text>
            <Text style={{ marginTop: 6 }}>Consultation Fee: ₹{doctor.fee}</Text>
            <Text style={{ marginTop: 6 }}>Rating: ⭐ {doctor.rating}</Text>
          </Card.Content>
        </Card>

        <Text style={{ marginTop: 16, marginBottom: 8, fontWeight: "700" }}>Available Slots</Text>
        <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
          {doctor.availableSlots.map(slot => (
            <Chip key={slot} style={{ margin: 4 }} icon="clock-outline">{slot}</Chip>
          ))}
        </View>

        <Button mode="contained" style={{ marginTop: 16 }} onPress={() => navigation.navigate("Booking", { doctor })}>
          Book Appointment
        </Button>
      </View>
    </View>
  );
}
