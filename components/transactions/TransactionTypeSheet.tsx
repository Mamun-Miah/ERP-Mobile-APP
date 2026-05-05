import React from 'react';
import { View, Text, Pressable, StyleSheet, Modal, ScrollView } from 'react-native';
import { ShoppingCart, ShoppingBag, ArrowDownLeft, ArrowUpRight, Wallet, CircleDollarSign, X } from 'lucide-react-native';
import { useRouter } from 'expo-router';

const TRANSACTION_TYPES = [
  { id: 'add-sale', label: 'Sales Invoice', icon: ShoppingCart, color: '#059669', bgColor: '#d1fae5', route: '/(screens)/add-sale' },
  { id: 'add-purchase', label: 'Purchase', icon: ShoppingBag, color: '#ef4444', bgColor: '#fee2e2', route: '/(screens)/add-purchase' },
  { id: 'payment-in', label: 'Payment In', icon: ArrowDownLeft, color: '#059669', bgColor: '#d1fae5', route: '/(screens)/payment-in' },
  { id: 'payment-out', label: 'Payment Out', icon: ArrowUpRight, color: '#ef4444', bgColor: '#fee2e2', route: '/(screens)/payment-out' },
  { id: 'sale-return', label: 'Sales Return', icon: ArrowDownLeft, color: '#d97706', bgColor: '#fef3c7', route: '/(screens)/sale-return' },
  { id: 'purchase-return', label: 'Purchase Return', icon: ArrowUpRight, color: '#d97706', bgColor: '#fef3c7', route: '/(screens)/purchase-return' },
  { id: 'expense', label: 'Expense', icon: Wallet, color: '#ef4444', bgColor: '#fee2e2', route: '/(screens)/expense' },
  { id: 'other-income', label: 'Other Income', icon: CircleDollarSign, color: '#059669', bgColor: '#d1fae5', route: '/(screens)/other-income' },
];

interface Props {
  visible: boolean;
  onClose: () => void;
}

export function TransactionTypeSheet({ visible, onClose }: Props) {
  const router = useRouter();

  const handleSelect = (route: string) => {
    onClose();
    router.push(route as any);
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={s.overlay}>
        <Pressable style={s.dismiss} onPress={onClose} />
        <View style={s.sheet}>
          <View style={s.header}>
            <Text style={s.title}>Add Transaction</Text>
            <Pressable onPress={onClose} style={s.close}><X size={20} color="#6b7280" /></Pressable>
          </View>
          <ScrollView contentContainerStyle={s.grid}>
            {TRANSACTION_TYPES.map(type => {
              const Icon = type.icon;
              return (
                <Pressable key={type.id} style={s.item} onPress={() => handleSelect(type.route)}>
                  <View style={[s.iconBox, { backgroundColor: type.bgColor }]}><Icon size={24} color={type.color} /></View>
                  <Text style={s.label}>{type.label}</Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const s = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  dismiss: { flex: 1 },
  sheet: { backgroundColor: '#ffffff', borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingBottom: 40 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  title: { fontSize: 18, fontWeight: '700', color: '#111827' },
  close: { padding: 4 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', padding: 12 },
  item: { width: '33.33%', alignItems: 'center', paddingVertical: 16 },
  iconBox: { width: 56, height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  label: { fontSize: 12, fontWeight: '600', color: '#374151', textAlign: 'center' },
});
