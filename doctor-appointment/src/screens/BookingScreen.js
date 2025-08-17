import React, { useState } from "react";
import { View } from "react-native";
import { Appbar, Text, SegmentedButtons, Button, TextInput } from "react-native-paper";
import DateTimePicker from "@react-native-community/datetimepicker";
import { createAppointment, currentUser } from "../services/storage";
import { theme } from "../theme/theme";

export default function BookingScreen({ route, navigation }) {
  const { doctor } = route.params;
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [time, setTime] = useState(doctor.availableSlots[0]);
  const [notes, setNotes] = useState("");

  const onConfirm = async () => {
    const user = await currentUser();
    if (!user) return navigation.replace("Login");
    await createAppointment({ userId: user.id, doctorId: doctor.id, dateISO: date.toISOString().slice(0,10), time, notes });
    navigation.replace("MyAppointments");
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title={`Book • ${doctor.name}`} />
      </Appbar.Header>

      <View style={{ padding: 16 }}>
        <Text style={{ fontWeight: "700", marginBottom: 8 }}>Select Date</Text>
        <Button mode="outlined" onPress={() => setShowPicker(true)}>{date.toDateString()}</Button>
        {showPicker && (
          <DateTimePicker value={date} mode="date" onChange={(e, selected) => { setShowPicker(false); if (selected) setDate(selected); }} />
        )}

        <Text style={{ fontWeight: "700", marginVertical: 8 }}>Select Time</Text>
        <SegmentedButtons value={time} onValueChange={setTime} buttons={doctor.availableSlots.map(s => ({ value: s, label: s }))} />

        <Text style={{ fontWeight: "700", marginVertical: 8 }}>Notes (optional)</Text>
        <TextInput mode="outlined" placeholder="Symptoms or message for doctor" multiline value={notes} onChangeText={setNotes} />

        <Button mode="contained" style={{ marginTop: 16 }} onPress={onConfirm}>Confirm Appointment</Button>
      </View>
    </View>
  );
}
