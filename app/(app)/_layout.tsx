// app/(app)/_layout.tsx

import React from "react";
import { View, StyleSheet } from "react-native";
import { Stack } from "expo-router";
import { SidebarProvider } from "../../src/context/SidebarContext";
import { AdminBottomNav } from "../../src/feature/admin/components/AdminBottomNav";
import { AdminSidebar } from "../../src/feature/admin/components/AdminSidebar";

function AppContent() {
  return (
    <View style={styles.container}>
      <Stack
        screenOptions={{
          headerShown: false,
          animation: "slide_from_right",
        }}
      >
        <Stack.Screen name="dashboard" />
        <Stack.Screen name="students" />
        <Stack.Screen name="faculty" />
        <Stack.Screen name="agents" />
        <Stack.Screen name="classes" />
        <Stack.Screen name="cash-payments" />
        <Stack.Screen name="profile" />
      </Stack>
      <AdminBottomNav />
      <AdminSidebar />
    </View>
  );
}

export default function AppLayout() {
  return (
    <SidebarProvider>
      <AppContent />
    </SidebarProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
