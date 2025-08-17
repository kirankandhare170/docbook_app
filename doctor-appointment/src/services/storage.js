import AsyncStorage from "@react-native-async-storage/async-storage";

const KEYS = {
  USERS: "APP_USERS",
  SESSION: "APP_SESSION",
  APPOINTMENTS: "APP_APPOINTMENTS"
};

export async function seedIfNeeded() {
  const u = await AsyncStorage.getItem(KEYS.USERS);
  if (!u) await AsyncStorage.setItem(KEYS.USERS, JSON.stringify([]));
  const a = await AsyncStorage.getItem(KEYS.APPOINTMENTS);
  if (!a) await AsyncStorage.setItem(KEYS.APPOINTMENTS, JSON.stringify([]));
}

export async function signup({name, email, password}) {
  if (!email || !password || !name) throw new Error("All fields are required");
  const raw = await AsyncStorage.getItem(KEYS.USERS);
  const users = raw ? JSON.parse(raw) : [];
  const exists = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (exists) throw new Error("Email already registered");
  const newUser = { id: String(Date.now()), name, email, password };
  users.push(newUser);
  await AsyncStorage.setItem(KEYS.USERS, JSON.stringify(users));
  await AsyncStorage.setItem(KEYS.SESSION, JSON.stringify({ userId: newUser.id }));
  return newUser;
}

export async function login({email, password}) {
  const raw = await AsyncStorage.getItem(KEYS.USERS);
  const users = raw ? JSON.parse(raw) : [];
  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
  if (!user) throw new Error("Invalid email or password");
  await AsyncStorage.setItem(KEYS.SESSION, JSON.stringify({ userId: user.id }));
  return user;
}

export async function logout() {
  await AsyncStorage.removeItem(KEYS.SESSION);
}

export async function currentUser() {
  const sess = await AsyncStorage.getItem(KEYS.SESSION);
  if (!sess) return null;
  const { userId } = JSON.parse(sess);
  const raw = await AsyncStorage.getItem(KEYS.USERS);
  const users = raw ? JSON.parse(raw) : [];
  return users.find(u => u.id === userId) || null;
}

export async function createAppointment({ userId, doctorId, dateISO, time, notes }) {
  if (!userId || !doctorId || !dateISO || !time) throw new Error("Missing fields");
  const raw = await AsyncStorage.getItem(KEYS.APPOINTMENTS);
  const list = raw ? JSON.parse(raw) : [];
  const appt = {
    id: String(Date.now()),
    userId, doctorId, dateISO, time, notes, status: "Booked", createdAt: new Date().toISOString()
  };
  list.push(appt);
  await AsyncStorage.setItem(KEYS.APPOINTMENTS, JSON.stringify(list));
  return appt;
}

export async function getAppointmentsByUser(userId) {
  const raw = await AsyncStorage.getItem(KEYS.APPOINTMENTS);
  const list = raw ? JSON.parse(raw) : [];
  return list.filter(a => a.userId === userId).sort((a,b) => new Date(a.dateISO) - new Date(b.dateISO));
}

export async function cancelAppointment(apptId) {
  const raw = await AsyncStorage.getItem(KEYS.APPOINTMENTS);
  const list = raw ? JSON.parse(raw) : [];
  const idx = list.findIndex(a => a.id === apptId);
  if (idx >= 0) {
    list[idx].status = "Cancelled";
    await AsyncStorage.setItem(KEYS.APPOINTMENTS, JSON.stringify(list));
  }
}
