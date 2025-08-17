import React from "react";
import { View } from "react-native";
import { Card, Text, Avatar, Button } from "react-native-paper";
import { theme } from "../theme/theme";

export default function DoctorCard({ doctor, onPress }) {
  return (
    <Card mode="elevated" style={{ marginVertical: 8, borderRadius: theme.round }} onPress={onPress}>
      <Card.Title
        title={doctor.name}
        subtitle={`${doctor.specialization} • ${doctor.experienceYears} yrs`}
        left={(props) => <Avatar.Image {...props} source={doctor.image} />}
      />
      <Card.Content>
        <Text>{doctor.hospital}</Text>
        <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 8 }}>
          <Text style={{ fontWeight: "600" }}>₹{doctor.fee}</Text>
          <Text>⭐ {doctor.rating}</Text>
        </View>
      </Card.Content>
      <Card.Actions>
        <Button mode="contained" onPress={onPress}>Book</Button>
      </Card.Actions>
    </Card>
  );
}
